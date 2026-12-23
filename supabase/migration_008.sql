-- 管理員與審核權限（先清空 SQL Editor，只貼這段執行）
alter table profiles add column if not exists is_admin boolean not null default false;

create function is_admin() returns boolean language sql security definer stable set search_path = public as $$
  select coalesce((select is_admin from profiles where id = auth.uid()), false)
$$;

-- 一般使用者不可自行把自己設成管理員
create function protect_admin_flag() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.is_admin is distinct from old.is_admin and not coalesce((select is_admin from profiles where id = auth.uid()), false) then
    new.is_admin := old.is_admin;
  end if;
  return new;
end $$;
create trigger trg_protect_admin before update on profiles for each row execute function protect_admin_flag();

create policy "admin read all submissions" on submissions for select using (is_admin());
create policy "admin review submissions" on submissions for update using (is_admin()) with check (true);
create policy "admin delete submissions" on submissions for delete using (is_admin());
grant execute on function is_admin() to anon, authenticated;
notify pgrst, 'reload schema';

-- 設定自己為管理員（把信箱換成你登入網站用的信箱，單獨執行這一行）：
-- update profiles set is_admin = true where id = (select id from auth.users where email = 'YOUR_EMAIL');
