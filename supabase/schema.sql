-- 揪式桌遊 schema：貼到 Supabase SQL Editor 執行
create extension if not exists pg_trgm;

create table profiles (
  id uuid primary key references auth.users on delete cascade,
  name text not null default '玩家', avatar text, created_at timestamptz default now()
);
create function handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin insert into profiles(id, name) values (new.id, coalesce(new.raw_user_meta_data->>'name', split_part(new.email,'@',1))); return new; end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function handle_new_user();

create table games (
  id text primary key, name_zh text not null, name_en text not null, desc_zh text, desc_en text,
  emoji text, color text, players text, play_time int, buy_url text, video_url text,
  stat_difficulty int, stat_strategy int, stat_luck int, stat_interaction int, stat_replay int
);
create table tags (name text primary key);
create table game_tags (game_id text references games on delete cascade, tag text references tags on delete cascade, primary key (game_id, tag));

create table ratings (
  game_id text references games on delete cascade, user_id uuid references profiles on delete cascade default auth.uid(),
  stars int check (stars between 1 and 5), primary key (game_id, user_id)
);
create table comments (
  id bigint generated always as identity primary key, game_id text references games on delete cascade,
  user_id uuid references profiles default auth.uid(), body text not null, created_at timestamptz default now()
);
create table comment_likes (
  comment_id bigint references comments on delete cascade, user_id uuid references profiles default auth.uid(),
  primary key (comment_id, user_id)
);
create view comments_ranked as
  select c.*, p.name as user_name, (select count(*) from comment_likes l where l.comment_id = c.id) as likes
  from comments c join profiles p on p.id = c.user_id;
create view game_rating as select game_id, round(avg(stars),1) as rating, count(*) as votes from ratings group by game_id;

create table news (id bigint generated always as identity primary key, tag text, title_zh text, title_en text, color text, created_at timestamptz default now());
create table posts (id bigint generated always as identity primary key, board text, title text not null, body text, user_id uuid references profiles default auth.uid(), created_at timestamptz default now());
create table fundings (id bigint generated always as identity primary key, name_zh text, name_en text, emoji text, color text, goal int, raised int, ends_at date, url text);
create table meetups (
  id bigint generated always as identity primary key, host_id uuid references profiles default auth.uid(),
  game text not null, place text, starts_at timestamptz not null, seats int not null default 4
);
create table meetup_members (meetup_id bigint references meetups on delete cascade, user_id uuid references profiles default auth.uid(), primary key (meetup_id, user_id));
create table stories (id bigint generated always as identity primary key, kind text check (kind in ('larp','murder','trpg')), title_zh text, title_en text, meta_zh text, meta_en text, emoji text, color text, author_id uuid references profiles);
create table dice_rolls (id bigint generated always as identity primary key, room text not null, user_id uuid references profiles default auth.uid(), expr text, total int, created_at timestamptz default now());

-- 搜尋索引
create index games_search on games using gin ((name_zh || ' ' || name_en) gin_trgm_ops);
create index comments_search on comments using gin (body gin_trgm_ops);
create index posts_search on posts using gin (title gin_trgm_ops);

-- RLS：全部可讀；寫入限本人
do $$ declare t text; begin
  foreach t in array array['profiles','games','tags','game_tags','ratings','comments','comment_likes','news','posts','fundings','meetups','meetup_members','stories','dice_rolls'] loop
    execute format('alter table %I enable row level security', t);
    execute format('create policy "read all" on %I for select using (true)', t);
  end loop;
end $$;
create policy "own profile" on profiles for update using (auth.uid() = id);
create policy "rate" on ratings for insert with check (auth.uid() = user_id);
create policy "rate upd" on ratings for update using (auth.uid() = user_id);
create policy "comment" on comments for insert with check (auth.uid() = user_id);
create policy "comment del" on comments for delete using (auth.uid() = user_id);
create policy "like" on comment_likes for insert with check (auth.uid() = user_id);
create policy "unlike" on comment_likes for delete using (auth.uid() = user_id);
create policy "post" on posts for insert with check (auth.uid() = user_id);
create policy "meetup" on meetups for insert with check (auth.uid() = host_id);
create policy "join" on meetup_members for insert with check (auth.uid() = user_id);
create policy "leave" on meetup_members for delete using (auth.uid() = user_id);
create policy "story" on stories for insert with check (auth.uid() = author_id);
create policy "story upd" on stories for update using (auth.uid() = author_id);
create policy "roll" on dice_rolls for insert with check (auth.uid() = user_id);

alter publication supabase_realtime add table dice_rolls, comments, meetup_members;

-- 初始資料
insert into tags values ('策略'),('家庭'),('派對'),('合作'),('推理'),('卡牌'),('輕度'),('重度');
insert into games(id,name_zh,name_en,desc_zh,desc_en,emoji,color,players,play_time,stat_difficulty,stat_strategy,stat_luck,stat_interaction,stat_replay) values
('catan','卡坦島','Catan','收集資源、交易、建設村莊與道路，成為卡坦島的霸主。','Collect, trade and build settlements to rule the island.','🌾','#D7863D','3-4',90,3,4,3,5,5),
('pandemic','瘟疫危機','Pandemic','全員合作對抗全球疫情，在爆發前找出解藥。','Work together to cure diseases before the world falls.','🧪','#2FA39A','2-4',45,3,4,2,4,4),
('codenames','密碼領域','Codenames','用一個詞暗示隊友找出所有己方特務。','Give one-word clues to find your agents.','🕵️','#8B5CF6','4-8',20,1,2,2,5,5),
('wingspan','展翅翱翔','Wingspan','打造鳥類保護區，收集卡牌與食物，組出引擎。','Build an aviary and chain card engines.','🦉','#5B8DEF','1-5',60,3,4,2,2,4),
('gloomhaven','幽港迷城','Gloomhaven','史詩級戰役，角色會成長，選擇會改變世界。','Epic campaign where choices reshape the world.','⚔️','#B24BF3','1-4',120,5,5,2,3,5),
('dixit','妙語說書人','Dixit','用畫面說故事，讓部分人猜中就是成功。','Tell stories with art; be clear but not too clear.','🎨','#E56B9B','3-6',30,1,1,3,5,4);
insert into game_tags values ('catan','策略'),('catan','家庭'),('pandemic','合作'),('pandemic','策略'),('codenames','派對'),('codenames','推理'),('codenames','輕度'),('wingspan','卡牌'),('wingspan','策略'),('wingspan','家庭'),('gloomhaven','重度'),('gloomhaven','合作'),('gloomhaven','策略'),('dixit','派對'),('dixit','家庭'),('dixit','輕度');
