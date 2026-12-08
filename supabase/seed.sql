-- 範例資料（新聞、募資、揪團、劇本）。先清空編輯器，只貼這段執行。
insert into news(tag,title_zh,title_en,color) values
('新品','《展翅翱翔》亞洲版新擴充確認發售','Wingspan Asia expansion confirmed','#5B8DEF'),
('活動','台北桌遊展 2027 售票開跑','Taipei Board Game Expo 2027 tickets open','#8B5CF6'),
('評測','本月最值得入手的五款輕度遊戲','Five light games worth buying this month','#E0A93B'),
('產業','獨立設計師在募資平台的新趨勢','New trends for indie designers on crowdfunding','#2FA39A');
insert into fundings(name_zh,name_en,emoji,color,goal,raised,ends_at) values
('星海行商','Star Traders','🚀','#5B8DEF',800000,1260000,current_date+12),
('貓咪咖啡廳','Cat Café','🐱','#E56B9B',300000,187000,current_date+21),
('龍脈','Dragon Veins','🐉','#8B5CF6',1000000,412000,current_date+30);
insert into stories(kind,title_zh,title_en,meta_zh,meta_en,emoji,color) values
('larp','王城的最後一夜','Last Night of the Citadel','12 人・4 小時','12 ppl · 4h','🏰','#B24BF3'),
('larp','賽博刺客','Cyber Assassin','8 人・3 小時','8 ppl · 3h','🤖','#2FA39A'),
('murder','雨夜山莊','Rainy Night Manor','6 人・硬核推理','6 ppl · hardcore','🌧️','#5B8DEF'),
('murder','戲班驚魂','Opera Troupe Terror','7 人・情感機制','7 ppl · emotional','🎭','#8B5CF6'),
('murder','最後的晚餐','The Last Supper','5 人・歡樂','5 ppl · fun','🍷','#E0A93B'),
('trpg','失落神殿的回聲','Echoes of the Lost Temple','by 墨羽・5E','by Moyu · 5E','🗿','#D7863D'),
('trpg','霓虹夜行者','Neon Nightwalker','by Kira・自製系統','by Kira · homebrew','🌃','#B24BF3');
