-- 揪團聊天（先清空 SQL Editor，只貼這段執行）
create table meetup_messages (
  id bigint generated always as identity primary key,
  meetup_id bigint references meetups on delete cascade,
  user_id uuid references profiles default auth.uid(),
  body text not null, created_at timestamptz default now()
);
alter table meetup_messages enable row level security;
create policy "read all" on meetup_messages for select using (true);
create policy "send" on meetup_messages for insert with check (auth.uid() = user_id);
grant select on meetup_messages to anon, authenticated;
grant insert on meetup_messages to authenticated;
grant usage, select on all sequences in schema public to anon, authenticated;
alter publication supabase_realtime add table meetup_messages;
notify pgrst, 'reload schema';
