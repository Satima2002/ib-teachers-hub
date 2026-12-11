-- Два новых типа материалов: «клуб» (отряд) и «экзамен» (босс-уровень).
-- Запустить один раз: Supabase → SQL Editor.
alter table hub.posts drop constraint if exists posts_type_check;
alter table hub.posts
  add constraint posts_type_check
  check (type in ('seminar', 'article', 'trainer', 'event', 'club', 'exam'));
