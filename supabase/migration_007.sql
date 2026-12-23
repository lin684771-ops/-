-- 創作者投稿（先清空 SQL Editor，只貼這段執行）
create table submissions (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references profiles on delete cascade,
  type text not null check (type in ('game','murder','trpg','pnp','gear')),
  title text not null,
  data jsonb not null default '{}',
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  note text,
  created_at timestamptz default now()
);
create index on submissions (status, type);
alter table submissions enable row level security;
create policy "read approved or own" on submissions for select using (status = 'approved' or auth.uid() = user_id);
create policy "submit" on submissions for insert with check (auth.uid() = user_id and status = 'pending');
create policy "edit own pending" on submissions for update using (auth.uid() = user_id and status = 'pending') with check (status = 'pending');
create policy "delete own pending" on submissions for delete using (auth.uid() = user_id and status = 'pending');
grant select on submissions to anon, authenticated;
grant insert, update, delete on submissions to authenticated;
notify pgrst, 'reload schema';
-- 審核：到 Table Editor 把 status 改成 approved（或 rejected 並填 note）
