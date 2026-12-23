-- 通知（小紅點）與主持人預約（先清空 SQL Editor，只貼這段執行）
create table notifications (
  id bigint generated always as identity primary key,
  user_id uuid not null references profiles on delete cascade,
  kind text not null check (kind in ('reply','chat')),
  ref text not null,
  read boolean not null default false,
  created_at timestamptz default now()
);
create index on notifications (user_id, read);

create function notify_reply() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into notifications(user_id, kind, ref)
    select p.user_id, 'reply', new.post_id::text from posts p
    where p.id = new.post_id and p.user_id is not null and p.user_id <> new.user_id;
  return new;
end $$;
create trigger trg_notify_reply after insert on post_replies for each row execute function notify_reply();

-- 同一揪團未讀只留一筆，避免紅點過多
create function notify_chat() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into notifications(user_id, kind, ref)
    select m.user_id, 'chat', new.meetup_id::text from meetup_members m
    where m.meetup_id = new.meetup_id and m.user_id <> new.user_id
      and not exists (select 1 from notifications n where n.user_id = m.user_id and n.kind = 'chat' and n.ref = new.meetup_id::text and not n.read);
  return new;
end $$;
create trigger trg_notify_chat after insert on meetup_messages for each row execute function notify_chat();

alter table notifications enable row level security;
create policy "own read" on notifications for select using (auth.uid() = user_id);
create policy "own update" on notifications for update using (auth.uid() = user_id);

create table host_bookings (
  id bigint generated always as identity primary key,
  host_id text not null, user_id uuid not null default auth.uid() references profiles,
  starts_at timestamptz not null, people int default 4, note text, status text default 'pending', created_at timestamptz default now()
);
alter table host_bookings enable row level security;
create policy "own bookings read" on host_bookings for select using (auth.uid() = user_id);
create policy "book" on host_bookings for insert with check (auth.uid() = user_id);

grant select, update on notifications to authenticated;
grant select, insert on host_bookings to authenticated;
grant usage, select on all sequences in schema public to anon, authenticated;
alter publication supabase_realtime add table notifications;
notify pgrst, 'reload schema';
