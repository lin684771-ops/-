-- 愛心、收藏、瀏覽次數（先清空 SQL Editor，只貼這段執行）
create table item_marks (
  user_id uuid not null default auth.uid() references profiles on delete cascade,
  kind text not null check (kind in ('game','venue')),
  item_id text not null,
  mark text not null check (mark in ('like','fav')),
  created_at timestamptz default now(),
  primary key (user_id, kind, item_id, mark)
);
create table item_views (kind text not null, item_id text not null, views bigint not null default 0, primary key (kind, item_id));

create function bump_view(p_kind text, p_item text) returns void language sql security definer set search_path = public as $$
  insert into item_views(kind, item_id, views) values (p_kind, p_item, 1)
  on conflict (kind, item_id) do update set views = item_views.views + 1;
$$;

create view item_stats as
  select k.kind, k.item_id,
    (select count(*) from item_marks m where m.kind = k.kind and m.item_id = k.item_id and m.mark = 'like') as likes,
    (select count(*) from item_marks m where m.kind = k.kind and m.item_id = k.item_id and m.mark = 'fav') as favs,
    coalesce((select v.views from item_views v where v.kind = k.kind and v.item_id = k.item_id), 0) as views
  from (select kind, item_id from item_marks union select kind, item_id from item_views) k;

alter table item_marks enable row level security;
alter table item_views enable row level security;
create policy "own marks read" on item_marks for select using (auth.uid() = user_id);
create policy "own marks add" on item_marks for insert with check (auth.uid() = user_id);
create policy "own marks del" on item_marks for delete using (auth.uid() = user_id);

grant select, insert, delete on item_marks to authenticated;
grant select on item_stats to anon, authenticated;
grant execute on function bump_view(text, text) to anon, authenticated;
notify pgrst, 'reload schema';
