insert into public.languages (code, name, native_name, tts_locale, romanization, sort_order) values
  ('fr', 'French', 'Français', 'fr-FR', null, 1),
  ('es', 'Spanish', 'Español', 'es-ES', null, 2),
  ('ko', 'Korean', '한국어', 'ko-KR', 'Revised Romanization', 3),
  ('zh', 'Chinese', '中文', 'zh-CN', 'Pinyin', 4),
  ('ja', 'Japanese', '日本語', 'ja-JP', 'Hepburn', 5),
  ('en', 'English', 'English', 'en-US', null, 6)
on conflict (code) do update set name = excluded.name, native_name = excluded.native_name,
  tts_locale = excluded.tts_locale, romanization = excluded.romanization, sort_order = excluded.sort_order;

-- Daily goal is now minutes per day, as the app asks for it.
alter table public.profiles drop constraint profiles_daily_goal_check;
update public.profiles set daily_goal = 10 where daily_goal not in (5, 10, 15, 20);
alter table public.profiles alter column daily_goal set default 10;
alter table public.profiles add constraint profiles_daily_goal_check check (daily_goal in (5, 10, 15, 20));