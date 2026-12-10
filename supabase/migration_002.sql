-- 新功能資料表（先清空 SQL Editor，只貼這段執行）
create table venues (id bigint generated always as identity primary key, name text not null, city text, address text, tags text[] default '{}', emoji text default '🏪', color text default '#6C8CF0', url text);
create table venue_reviews (venue_id bigint references venues on delete cascade, user_id uuid references profiles default auth.uid(), stars int check (stars between 1 and 5), body text, created_at timestamptz default now(), primary key (venue_id, user_id));
create view venue_rating as select venue_id, round(avg(stars),1) as rating, count(*) as votes from venue_reviews group by venue_id;

create table listings (
  id bigint generated always as identity primary key,
  kind text not null check (kind in ('murder','trpg','host','designer','studio')),
  name_zh text not null, name_en text, city text, tags text[] default '{}', bio_zh text, bio_en text,
  emoji text default '🎲', color text default '#6C8CF0', url text, owner_id uuid references profiles default auth.uid()
);
create index listings_search on listings using gin ((name_zh || ' ' || coalesce(name_en,'') || ' ' || coalesce(bio_zh,'')) gin_trgm_ops);

create table post_replies (id bigint generated always as identity primary key, post_id bigint references posts on delete cascade, user_id uuid references profiles default auth.uid(), body text not null, created_at timestamptz default now());
create table post_likes (post_id bigint references posts on delete cascade, user_id uuid references profiles default auth.uid(), primary key (post_id, user_id));
create view posts_ranked as
  select p.*, pr.name as user_name,
    (select count(*) from post_replies r where r.post_id = p.id) as replies,
    (select count(*) from post_likes l where l.post_id = p.id) as likes
  from posts p left join profiles pr on pr.id = p.user_id;

create table pnp_designs (
  id bigint generated always as identity primary key, title_zh text not null, title_en text, game_id text references games,
  kind text default 'expansion', difficulty int default 2, tags text[] default '{}', emoji text default '✂️', color text default '#6C8CF0',
  file_url text, author_id uuid references profiles default auth.uid(), created_at timestamptz default now()
);
create table releases (
  id bigint generated always as identity primary key, name_zh text not null, name_en text, emoji text default '🆕', color text default '#6C8CF0',
  release_date date, publisher text, blurb_zh text, blurb_en text, funding_id bigint references fundings
);

do $$ declare t text; begin
  foreach t in array array['venues','venue_reviews','listings','post_replies','post_likes','pnp_designs','releases'] loop
    execute format('alter table %I enable row level security', t);
    execute format('create policy "read all" on %I for select using (true)', t);
  end loop;
end $$;
create policy "review" on venue_reviews for insert with check (auth.uid() = user_id);
create policy "review upd" on venue_reviews for update using (auth.uid() = user_id);
create policy "listing" on listings for insert with check (auth.uid() = owner_id);
create policy "reply" on post_replies for insert with check (auth.uid() = user_id);
create policy "plike" on post_likes for insert with check (auth.uid() = user_id);
create policy "punlike" on post_likes for delete using (auth.uid() = user_id);
create policy "pnp" on pnp_designs for insert with check (auth.uid() = author_id);

grant usage on schema public to anon, authenticated;
grant select on all tables in schema public to anon, authenticated;
grant insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to anon, authenticated;
notify pgrst, 'reload schema';

-- 範例資料
insert into venues(name,city,address,tags,emoji,color) values
('骰子森林桌遊店','台北','信義區松高路 12 號','{"策略","家庭","可包場"}','🌲','#2FA39A'),
('夜貓劇本殺館','台北','中山區林森北路 88 號','{"劇本殺","推理"}','🐈‍⬛','#6C8CF0'),
('龍巢冒險者酒館','台中','西區公益路 200 號','{"TRPG","奇幻"}','🐲','#9B7BE8'),
('小熊桌遊咖啡','高雄','前鎮區中山三路 5 號','{"親子","輕度"}','🧸','#F2C14E');
insert into listings(kind,name_zh,name_en,city,tags,bio_zh,bio_en,emoji,color) values
('murder','雨夜山莊','Rainy Night Manor','台北','{"硬核","6人"}','經典本格推理，適合進階玩家。','Classic whodunit for veterans.','🌧️','#5B8DEF'),
('murder','戲班驚魂','Opera Troupe Terror','台北','{"情感","7人"}','情感沉浸型劇本。','Emotional immersive script.','🎭','#6C8CF0'),
('trpg','失落神殿的回聲','Echoes of the Lost Temple','線上','{"5E","奇幻"}','適合新手的 5E 冒險。','Beginner-friendly 5E adventure.','🗿','#D7863D'),
('host','阿凱','Kai','台北','{"劇本殺","TRPG","新手友善"}','三年主持經驗，擅長帶新手。','3 years hosting; great with beginners.','🎙️','#F2C14E'),
('host','Momo','Momo','台中','{"桌遊教學","派對"}','桌遊教學與活動主持。','Board game teaching and event hosting.','🎤','#E56B9B'),
('designer','墨羽','Moyu','線上','{"TRPG","卡牌"}','獨立桌遊設計師，作品《失落神殿》。','Indie designer of Lost Temple.','✒️','#9B7BE8'),
('designer','Kira','Kira','台北','{"自製系統","科幻"}','專注科幻 TRPG 規則設計。','Sci-fi TRPG rules designer.','🛰️','#2FA39A'),
('studio','星海工作室','Starsea Studio','台北','{"募資","策略"}','《星海行商》發行團隊。','Publisher of Star Traders.','🚀','#5B8DEF'),
('studio','貓咪日常','Cat Daily','新北','{"親子","輕度"}','主打可愛風親子桌遊。','Cute family-friendly games.','🐱','#E56B9B');
insert into pnp_designs(title_zh,title_en,game_id,kind,difficulty,tags,emoji,color) values
('卡坦島：海盜擴充','Catan: Pirates','catan','expansion',2,'{"擴充","列印"}','🏴‍☠️','#D7863D'),
('密碼領域：自製詞庫','Codenames: Custom Words','codenames','wordpack',1,'{"詞庫","派對"}','📝','#6C8CF0'),
('瘟疫危機：新角色卡','Pandemic: New Roles','pandemic','cards',3,'{"角色","合作"}','🧑‍⚕️','#2FA39A');
insert into releases(name_zh,name_en,emoji,color,release_date,publisher,blurb_zh,blurb_en) values
('星海行商 2','Star Traders 2','🚀','#5B8DEF',current_date+40,'星海工作室','太空貿易續作，新增派系與事件牌。','Space trading sequel with factions and events.'),
('貓咪咖啡廳','Cat Café','🐱','#E56B9B',current_date+60,'貓咪日常','經營可愛貓咪咖啡廳的輕度遊戲。','A light cat-café management game.'),
('龍脈','Dragon Veins','🐉','#6C8CF0',current_date+90,'獨立團隊','東方奇幻區域控制遊戲。','Eastern fantasy area-control.');
