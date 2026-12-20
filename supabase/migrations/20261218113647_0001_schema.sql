-- Lingua Doors — database schema, security (RLS) and game logic.

create table public.languages (
  code        text primary key,
  name        text not null,
  native_name text not null,
  tts_locale  text not null,
  romanization text,
  sort_order  int  not null default 0,
  is_active   boolean not null default true
);

create table public.courses (
  id            text primary key,
  language_code text not null references public.languages(code) on delete cascade,
  title         text not null,
  description   text
);
create index on public.courses(language_code);

create table public.units (
  id          text primary key,
  course_id   text not null references public.courses(id) on delete cascade,
  position    int  not null,
  title       text not null,
  description text,
  doodle      text,
  unique (course_id, position)
);

create table public.lessons (
  id         text primary key,
  unit_id    text not null references public.units(id) on delete cascade,
  position   int  not null,
  title      text not null,
  kind       text not null check (kind in ('words', 'sentences')),
  xp_reward  int  not null default 20 check (xp_reward between 1 and 100),
  unique (unit_id, position)
);

create table public.exercises (
  id        text primary key,
  lesson_id text not null references public.lessons(id) on delete cascade,
  position  int  not null,
  type      text not null check (type in (
              'intro','image_to_word','word_to_image','multiple_choice','listening',
              'fill_blank','translate','arrange','build','speak')),
  prompt    jsonb not null,
  unique (lesson_id, position)
);

create table public.exercise_solutions (
  exercise_id text primary key references public.exercises(id) on delete cascade,
  solution    jsonb not null
);

create table public.achievements (
  id          text primary key,
  title       text not null,
  description text not null,
  icon        text not null,
  metric      text not null check (metric in ('lessons','xp','streak','perfect','languages','units')),
  threshold   int  not null,
  sort_order  int  not null default 0
);

create table public.profiles (
  id                uuid primary key references auth.users(id) on delete cascade,
  username          text not null check (username ~ '^[A-Za-z0-9_]{3,24}$'),
  display_name      text check (char_length(display_name) <= 40),
  avatar            text not null default 'cat',
  total_xp          int  not null default 0,
  lessons_completed int  not null default 0,
  total_seconds     int  not null default 0,
  current_streak    int  not null default 0,
  longest_streak    int  not null default 0,
  last_active_date  date,
  daily_goal        int  not null default 30 check (daily_goal in (10, 20, 30, 50)),
  theme             text not null default 'system' check (theme in ('light','dark','system')),
  timezone          text not null default 'UTC' check (char_length(timezone) <= 64),
  active_language   text references public.languages(code),
  created_at        timestamptz not null default now()
);
create unique index profiles_username_lower on public.profiles (lower(username));
create index profiles_total_xp on public.profiles (total_xp desc);

create table public.user_languages (
  user_id         uuid not null references public.profiles(id) on delete cascade,
  language_code   text not null references public.languages(code) on delete cascade,
  xp              int  not null default 0,
  started_at      timestamptz not null default now(),
  last_studied_at timestamptz,
  primary key (user_id, language_code)
);

create table public.lesson_sessions (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references public.profiles(id) on delete cascade,
  lesson_id    text not null references public.lessons(id) on delete cascade,
  started_at   timestamptz not null default now(),
  completed_at timestamptz,
  correct      int,
  total        int,
  xp_awarded   int
);
create index on public.lesson_sessions (user_id, completed_at desc);

create table public.exercise_attempts (
  id          bigint generated always as identity primary key,
  session_id  uuid not null references public.lesson_sessions(id) on delete cascade,
  user_id     uuid not null references public.profiles(id) on delete cascade,
  exercise_id text not null references public.exercises(id) on delete cascade,
  answer      jsonb not null,
  is_correct  boolean not null,
  skipped     boolean not null default false,
  created_at  timestamptz not null default now()
);
create index on public.exercise_attempts (session_id, exercise_id);

create table public.user_lesson_progress (
  user_id            uuid not null references public.profiles(id) on delete cascade,
  lesson_id          text not null references public.lessons(id) on delete cascade,
  completions        int  not null default 0,
  best_accuracy      int  not null default 0,
  first_completed_at timestamptz,
  last_completed_at  timestamptz,
  primary key (user_id, lesson_id)
);

create table public.xp_transactions (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references public.profiles(id) on delete cascade,
  amount     int  not null check (amount > 0),
  source     text not null,
  lesson_id  text references public.lessons(id) on delete set null,
  created_at timestamptz not null default now()
);
create index on public.xp_transactions (created_at, user_id);
create index on public.xp_transactions (user_id, created_at desc);

create table public.daily_activity (
  user_id       uuid not null references public.profiles(id) on delete cascade,
  activity_date date not null,
  xp            int  not null default 0,
  lessons       int  not null default 0,
  seconds       int  not null default 0,
  primary key (user_id, activity_date)
);

create table public.user_achievements (
  user_id        uuid not null references public.profiles(id) on delete cascade,
  achievement_id text not null references public.achievements(id) on delete cascade,
  unlocked_at    timestamptz not null default now(),
  primary key (user_id, achievement_id)
);

alter table public.languages            enable row level security;
alter table public.courses              enable row level security;
alter table public.units                enable row level security;
alter table public.lessons              enable row level security;
alter table public.exercises            enable row level security;
alter table public.exercise_solutions   enable row level security;
alter table public.achievements         enable row level security;
alter table public.profiles             enable row level security;
alter table public.user_languages       enable row level security;
alter table public.lesson_sessions      enable row level security;
alter table public.exercise_attempts    enable row level security;
alter table public.user_lesson_progress enable row level security;
alter table public.xp_transactions      enable row level security;
alter table public.daily_activity       enable row level security;
alter table public.user_achievements    enable row level security;

create policy "content readable" on public.languages    for select using (true);
create policy "content readable" on public.courses      for select using (true);
create policy "content readable" on public.units        for select using (true);
create policy "content readable" on public.lessons      for select using (true);
create policy "content readable" on public.exercises    for select to authenticated using (true);
create policy "content readable" on public.achievements for select using (true);
revoke all on public.exercise_solutions from anon, authenticated;

create policy "own profile read"   on public.profiles for select to authenticated using (id = (select auth.uid()));
create policy "own profile update" on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

revoke insert, update, delete on public.profiles from anon, authenticated;
grant update (username, display_name, avatar, daily_goal, theme, timezone, active_language)
  on public.profiles to authenticated;

create policy "own languages read"   on public.user_languages for select to authenticated using (user_id = (select auth.uid()));
create policy "own languages insert" on public.user_languages for insert to authenticated with check (user_id = (select auth.uid()));
revoke insert, update, delete on public.user_languages from anon, authenticated;
grant insert (user_id, language_code) on public.user_languages to authenticated;

create policy "own rows read" on public.lesson_sessions      for select to authenticated using (user_id = (select auth.uid()));
create policy "own rows read" on public.exercise_attempts    for select to authenticated using (user_id = (select auth.uid()));
create policy "own rows read" on public.user_lesson_progress for select to authenticated using (user_id = (select auth.uid()));
create policy "own rows read" on public.xp_transactions      for select to authenticated using (user_id = (select auth.uid()));
create policy "own rows read" on public.daily_activity       for select to authenticated using (user_id = (select auth.uid()));
create policy "own rows read" on public.user_achievements    for select to authenticated using (user_id = (select auth.uid()));

revoke insert, update, delete on
  public.lesson_sessions, public.exercise_attempts, public.user_lesson_progress,
  public.xp_transactions, public.daily_activity, public.user_achievements,
  public.languages, public.courses, public.units, public.lessons, public.exercises, public.achievements
from anon, authenticated;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  base text;
  candidate text;
  tries int := 0;
begin
  base := regexp_replace(
    coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1), 'learner'),
    '[^A-Za-z0-9_]', '', 'g');
  if char_length(base) < 3 then base := base || 'learner'; end if;
  base := left(base, 20);
  candidate := base;
  while exists (select 1 from public.profiles where lower(username) = lower(candidate)) and tries < 25 loop
    tries := tries + 1;
    candidate := left(base, 18) || (floor(random() * 9000) + 1000)::int::text;
  end loop;

  insert into public.profiles (id, username, display_name)
  values (
    new.id,
    candidate,
    left(coalesce(nullif(new.raw_user_meta_data->>'display_name', ''), candidate), 40)
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.level_for_xp(xp int)
returns int language sql immutable as $$
  select floor(sqrt(greatest(xp, 0) / 25.0))::int + 1;
$$;

create or replace function public.complete_lesson_session(p_session uuid, p_user uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  s            public.lesson_sessions%rowtype;
  l            public.lessons%rowtype;
  prof         public.profiles%rowtype;
  v_lang       text;
  v_missing    int;
  v_total      int;
  v_correct    int;
  v_elapsed    int;
  v_prev       int;
  v_base       int;
  v_xp         int;
  v_perfect    boolean;
  v_today      date;
  v_streak     int;
  v_units_done int;
  v_lang_count int;
  v_daily_xp   int;
  v_unlocked   jsonb;
begin
  select * into s from public.lesson_sessions where id = p_session and user_id = p_user for update;
  if not found then raise exception 'session_not_found'; end if;
  if s.completed_at is not null then raise exception 'already_completed'; end if;

  select * into l from public.lessons where id = s.lesson_id;
  select c.language_code into v_lang
    from public.units u join public.courses c on c.id = u.course_id where u.id = l.unit_id;

  select count(*) into v_missing
    from public.exercises e
   where e.lesson_id = l.id and e.type <> 'intro'
     and not exists (
       select 1 from public.exercise_attempts a
        where a.session_id = s.id and a.exercise_id = e.id and (a.is_correct or a.skipped));
  if v_missing > 0 then raise exception 'lesson_incomplete'; end if;

  with firsts as (
    select distinct on (a.exercise_id) a.exercise_id, a.is_correct, a.skipped
      from public.exercise_attempts a
     where a.session_id = s.id
     order by a.exercise_id, a.created_at, a.id
  )
  select count(*) filter (where not f.skipped),
         count(*) filter (where f.is_correct and not f.skipped)
    into v_total, v_correct
    from firsts f join public.exercises e on e.id = f.exercise_id
   where e.type <> 'intro';

  v_elapsed := extract(epoch from (now() - s.started_at))::int;
  if v_elapsed < 10 then raise exception 'too_fast'; end if;
  v_elapsed := least(v_elapsed, 1800);

  select completions into v_prev from public.user_lesson_progress
   where user_id = p_user and lesson_id = l.id;

  v_base    := case when coalesce(v_prev, 0) = 0 then l.xp_reward else greatest(5, l.xp_reward / 2) end;
  v_perfect := v_total > 0 and v_correct = v_total;
  v_xp      := v_base + case when v_perfect then 10 else 0 end;

  update public.lesson_sessions
     set completed_at = now(), correct = v_correct, total = v_total, xp_awarded = v_xp
   where id = s.id;

  insert into public.xp_transactions (user_id, amount, source, lesson_id)
  values (p_user, v_xp, 'lesson', l.id);

  insert into public.user_lesson_progress as p (user_id, lesson_id, completions, best_accuracy, first_completed_at, last_completed_at)
  values (p_user, l.id, 1, case when v_total = 0 then 100 else round(100.0 * v_correct / v_total) end, now(), now())
  on conflict (user_id, lesson_id) do update
    set completions = p.completions + 1,
        best_accuracy = greatest(p.best_accuracy, excluded.best_accuracy),
        last_completed_at = now();

  select * into prof from public.profiles where id = p_user for update;
  begin
    v_today := (now() at time zone prof.timezone)::date;
  exception when others then
    v_today := (now() at time zone 'UTC')::date;
  end;

  v_streak := case
    when prof.last_active_date = v_today then greatest(prof.current_streak, 1)
    when prof.last_active_date = v_today - 1 then prof.current_streak + 1
    else 1
  end;

  insert into public.daily_activity as d (user_id, activity_date, xp, lessons, seconds)
  values (p_user, v_today, v_xp, 1, v_elapsed)
  on conflict (user_id, activity_date) do update
    set xp = d.xp + excluded.xp, lessons = d.lessons + 1, seconds = d.seconds + excluded.seconds
  returning xp into v_daily_xp;

  update public.profiles
     set total_xp = total_xp + v_xp,
         lessons_completed = lessons_completed + 1,
         total_seconds = total_seconds + v_elapsed,
         current_streak = v_streak,
         longest_streak = greatest(longest_streak, v_streak),
         last_active_date = v_today
   where id = p_user
  returning * into prof;

  insert into public.user_languages as ul (user_id, language_code, xp, last_studied_at)
  values (p_user, v_lang, v_xp, now())
  on conflict (user_id, language_code) do update
    set xp = ul.xp + excluded.xp, last_studied_at = now();

  select count(*) into v_lang_count from public.user_languages where user_id = p_user and xp > 0;
  select count(*) into v_units_done
    from public.units u
   where exists (select 1 from public.lessons x where x.unit_id = u.id)
     and not exists (
       select 1 from public.lessons x
        where x.unit_id = u.id
          and not exists (select 1 from public.user_lesson_progress pr where pr.user_id = p_user and pr.lesson_id = x.id));

  with ins as (
    insert into public.user_achievements (user_id, achievement_id)
    select p_user, a.id from public.achievements a
     where not exists (select 1 from public.user_achievements ua where ua.user_id = p_user and ua.achievement_id = a.id)
       and (
            (a.metric = 'lessons'   and prof.lessons_completed >= a.threshold)
         or (a.metric = 'xp'        and prof.total_xp >= a.threshold)
         or (a.metric = 'streak'    and prof.current_streak >= a.threshold)
         or (a.metric = 'perfect'   and v_perfect)
         or (a.metric = 'languages' and v_lang_count >= a.threshold)
         or (a.metric = 'units'     and v_units_done >= a.threshold))
    returning achievement_id
  )
  select coalesce(jsonb_agg(jsonb_build_object('id', a.id, 'title', a.title, 'description', a.description, 'icon', a.icon)), '[]'::jsonb)
    into v_unlocked
    from ins join public.achievements a on a.id = ins.achievement_id;

  return jsonb_build_object(
    'xp', v_xp,
    'correct', v_correct,
    'total', v_total,
    'perfect', v_perfect,
    'replay', coalesce(v_prev, 0) > 0,
    'seconds', v_elapsed,
    'streak', v_streak,
    'total_xp', prof.total_xp,
    'level', public.level_for_xp(prof.total_xp),
    'daily_xp', v_daily_xp,
    'daily_goal', prof.daily_goal,
    'achievements', v_unlocked
  );
end;
$$;

revoke all on function public.complete_lesson_session(uuid, uuid) from public, anon, authenticated;
grant execute on function public.complete_lesson_session(uuid, uuid) to service_role;

create or replace function public.get_leaderboard(p_period text default 'all', p_limit int default 50)
returns table (rank bigint, user_id uuid, username text, avatar text, xp bigint, level int)
language sql
stable
security definer
set search_path = ''
as $$
  with scores as (
    select p.id, p.username, p.avatar, p.total_xp,
           case when p_period = 'weekly' then
             coalesce((select sum(x.amount) from public.xp_transactions x
                        where x.user_id = p.id and x.created_at >= date_trunc('week', now())), 0)
           else p.total_xp end::bigint as score
      from public.profiles p
  )
  select rank() over (order by score desc) as rank, id, username, avatar, score, public.level_for_xp(total_xp)
    from scores
   where score > 0
   order by score desc, username
   limit least(greatest(coalesce(p_limit, 50), 1), 100);
$$;

create or replace function public.get_my_rank(p_period text default 'all')
returns table (rank bigint, xp bigint, total_players bigint)
language sql
stable
security definer
set search_path = ''
as $$
  with scores as (
    select p.id,
           case when p_period = 'weekly' then
             coalesce((select sum(x.amount) from public.xp_transactions x
                        where x.user_id = p.id and x.created_at >= date_trunc('week', now())), 0)
           else p.total_xp end::bigint as score
      from public.profiles p
  ), me as (select score from scores where id = auth.uid())
  select (select count(*) from scores s where s.score > me.score) + 1,
         me.score,
         (select count(*) from scores where score > 0)
    from me;
$$;

revoke all on function public.get_leaderboard(text, int) from public, anon;
revoke all on function public.get_my_rank(text) from public, anon;
grant execute on function public.get_leaderboard(text, int) to authenticated;
grant execute on function public.get_my_rank(text) to authenticated;
