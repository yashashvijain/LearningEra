-- Profile pictures are private to their owner, so the leaderboard never returns them.
create or replace function public.get_leaderboard(p_period text default 'all', p_limit int default 50)
returns table (rank bigint, user_id uuid, username text, avatar text, xp bigint, level int)
language sql
stable
security definer
set search_path = ''
as $$
  with scores as (
    select p.id, p.username, p.total_xp,
           case when p_period = 'weekly' then
             coalesce((select sum(x.amount) from public.xp_transactions x
                        where x.user_id = p.id and x.created_at >= date_trunc('week', now())), 0)
           else p.total_xp end::bigint as score
      from public.profiles p
  )
  select rank() over (order by score desc) as rank, id, username, null::text, score, public.level_for_xp(total_xp)
    from scores
   where score > 0
   order by score desc, username
   limit least(greatest(coalesce(p_limit, 50), 1), 100);
$$;

-- Same limit as AVATAR_MAX_LENGTH in src/lib/avatar.ts.
alter table public.profiles add constraint profiles_avatar_length check (char_length(avatar) <= 60000);

-- Lessons and results are written only by the database's own functions.
revoke insert, update, delete on public.lesson_catalog, public.lesson_completions from anon, authenticated;
revoke truncate, references, trigger on all tables in schema public from anon, authenticated;
