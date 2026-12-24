revoke all on function public.handle_new_user() from public, anon, authenticated;
alter function public.level_for_xp(int) set search_path = '';