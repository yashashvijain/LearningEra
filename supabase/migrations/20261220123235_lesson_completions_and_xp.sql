-- Lessons the app ships, with the XP each one is worth. Seeded from the app's content files.
create table if not exists public.lesson_catalog (
  id text primary key,
  language_code text not null references public.languages(code),
  title text not null,
  xp integer not null check (xp between 1 and 100)
);
alter table public.lesson_catalog enable row level security;
create policy "catalog readable" on public.lesson_catalog for select to anon, authenticated using (true);

-- One row per finished lesson.
create table if not exists public.lesson_completions (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id text not null references public.lesson_catalog(id),
  completed_at timestamptz not null default now(),
  correct integer not null check (correct >= 0),
  total integer not null check (total > 0 and correct <= total),
  seconds integer not null check (seconds between 0 and 1800),
  xp integer not null check (xp >= 0)
);
create index if not exists lesson_completions_user_idx on public.lesson_completions (user_id, completed_at desc);
alter table public.lesson_completions enable row level security;
create policy "own rows read" on public.lesson_completions for select to authenticated using (user_id = (select auth.uid()));

-- Records a finished lesson for the signed-in user. XP comes from the catalog, never from the client:
-- full XP the first time, half XP for a repeat, at most once per lesson per day.
create or replace function public.record_lesson_completion(p_lesson text, p_correct int, p_total int, p_seconds int)
returns table (xp_awarded int, total_xp int, current_streak int)
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  cat public.lesson_catalog;
  prof public.profiles;
  today date;
  award int;
  secs int := least(greatest(coalesce(p_seconds, 0), 0), 1800);
begin
  if uid is null then raise exception 'not signed in' using errcode = '42501'; end if;
  select * into cat from public.lesson_catalog where id = p_lesson;
  if not found then raise exception 'unknown lesson' using errcode = '22023'; end if;
  if p_total is null or p_total < 1 or p_total > 200 or p_correct is null or p_correct < 0 or p_correct > p_total then
    raise exception 'invalid score' using errcode = '22023';
  end if;

  select * into prof from public.profiles where id = uid for update;
  today := (now() at time zone coalesce(nullif(prof.timezone, ''), 'UTC'))::date;

  if exists (select 1 from public.lesson_completions c where c.user_id = uid and c.lesson_id = p_lesson
             and (c.completed_at at time zone coalesce(nullif(prof.timezone, ''), 'UTC'))::date = today) then
    award := 0;
  elsif exists (select 1 from public.lesson_completions c where c.user_id = uid and c.lesson_id = p_lesson) then
    award := greatest(cat.xp / 2, 1);
  else
    award := cat.xp;
  end if;

  insert into public.lesson_completions (user_id, lesson_id, correct, total, seconds, xp)
  values (uid, p_lesson, p_correct, p_total, secs, award);

  update public.profiles p set
    total_xp = p.total_xp + award,
    lessons_completed = p.lessons_completed + 1,
    total_seconds = p.total_seconds + secs,
    current_streak = case when p.last_active_date = today then greatest(p.current_streak, 1)
                          when p.last_active_date = today - 1 then p.current_streak + 1 else 1 end,
    longest_streak = greatest(p.longest_streak, case when p.last_active_date = today then greatest(p.current_streak, 1)
                          when p.last_active_date = today - 1 then p.current_streak + 1 else 1 end),
    last_active_date = today,
    active_language = coalesce(p.active_language, cat.language_code)
  where p.id = uid
  returning p.total_xp, p.current_streak into total_xp, current_streak;

  insert into public.daily_activity (user_id, activity_date, xp, lessons, seconds)
  values (uid, today, award, 1, secs)
  on conflict (user_id, activity_date) do update set
    xp = public.daily_activity.xp + excluded.xp,
    lessons = public.daily_activity.lessons + 1,
    seconds = public.daily_activity.seconds + excluded.seconds;

  insert into public.user_languages (user_id, language_code, xp, last_studied_at)
  values (uid, cat.language_code, award, now())
  on conflict (user_id, language_code) do update set
    xp = public.user_languages.xp + excluded.xp, last_studied_at = now();

  if award > 0 then
    insert into public.xp_transactions (user_id, amount, source) values (uid, award, 'lesson:' || p_lesson);
  end if;

  xp_awarded := award;
  return next;
end;
$$;
revoke all on function public.record_lesson_completion(text, int, int, int) from public, anon;
grant execute on function public.record_lesson_completion(text, int, int, int) to authenticated;