-- 揪團類型與地區（先清空 SQL Editor，只貼這段執行）
alter table meetups add column if not exists kind text default '桌遊';
alter table meetups add column if not exists region text;
notify pgrst, 'reload schema';
