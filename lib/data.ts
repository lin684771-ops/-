import type { Bi } from "./i18n";
const b = (zh: string, en: string): Bi => ({ zh, en });

export type Game = {
  id: string; name: Bi; desc: Bi; color: string; emoji: string;
  players: string; time: number; tags: string[];
  stats: { difficulty: number; strategy: number; luck: number; interaction: number; replay: number };
  rating: number; votes: number; buy: string; video: string;
};

export const tags = ["策略", "家庭", "派對", "合作", "推理", "卡牌", "輕度", "重度"];

export const games: Game[] = [
  { id: "catan", name: b("卡坦島", "Catan"), emoji: "🌾", color: "#D7863D", players: "3-4", time: 90, tags: ["策略", "家庭"],
    desc: b("收集資源、交易、建設村莊與道路，成為卡坦島的霸主。", "Collect, trade and build settlements to rule the island."),
    stats: { difficulty: 3, strategy: 4, luck: 3, interaction: 5, replay: 5 }, rating: 4.4, votes: 1280, buy: "#", video: "#" },
  { id: "pandemic", name: b("瘟疫危機", "Pandemic"), emoji: "🧪", color: "#2FA39A", players: "2-4", time: 45, tags: ["合作", "策略"],
    desc: b("全員合作對抗全球疫情，在爆發前找出解藥。", "Work together to cure diseases before the world falls."),
    stats: { difficulty: 3, strategy: 4, luck: 2, interaction: 4, replay: 4 }, rating: 4.3, votes: 960, buy: "#", video: "#" },
  { id: "codenames", name: b("密碼領域", "Codenames"), emoji: "🕵️", color: "#6C8CF0", players: "4-8", time: 20, tags: ["派對", "推理", "輕度"],
    desc: b("用一個詞暗示隊友找出所有己方特務。", "Give one-word clues to find your agents."),
    stats: { difficulty: 1, strategy: 2, luck: 2, interaction: 5, replay: 5 }, rating: 4.2, votes: 2040, buy: "#", video: "#" },
  { id: "wingspan", name: b("展翅翱翔", "Wingspan"), emoji: "🦉", color: "#5B8DEF", players: "1-5", time: 60, tags: ["卡牌", "策略", "家庭"],
    desc: b("打造鳥類保護區，收集卡牌與食物，組出引擎。", "Build an aviary and chain card engines."),
    stats: { difficulty: 3, strategy: 4, luck: 2, interaction: 2, replay: 4 }, rating: 4.5, votes: 1510, buy: "#", video: "#" },
  { id: "gloomhaven", name: b("幽港迷城", "Gloomhaven"), emoji: "⚔️", color: "#9B7BE8", players: "1-4", time: 120, tags: ["重度", "合作", "策略"],
    desc: b("史詩級戰役，角色會成長，選擇會改變世界。", "Epic campaign where choices reshape the world."),
    stats: { difficulty: 5, strategy: 5, luck: 2, interaction: 3, replay: 5 }, rating: 4.7, votes: 780, buy: "#", video: "#" },
  { id: "dixit", name: b("妙語說書人", "Dixit"), emoji: "🎨", color: "#E56B9B", players: "3-6", time: 30, tags: ["派對", "家庭", "輕度"],
    desc: b("用畫面說故事，讓部分人猜中就是成功。", "Tell stories with art; be clear but not too clear."),
    stats: { difficulty: 1, strategy: 1, luck: 3, interaction: 5, replay: 4 }, rating: 4.1, votes: 1120, buy: "#", video: "#" },
];

export const news = [
  { id: 1, tag: "新品", title: b("《展翅翱翔》亞洲版新擴充確認發售", "Wingspan Asia expansion confirmed"), date: "11/28", ageDays: 3, color: "#5B8DEF" },
  { id: 2, tag: "活動", title: b("台北桌遊展 2027 售票開跑", "Taipei Board Game Expo 2027 tickets open"), date: "11/26", ageDays: 5, color: "#6C8CF0" },
  { id: 3, tag: "評測", title: b("本月最值得入手的五款輕度遊戲", "Five light games worth buying this month"), date: "11/24", ageDays: 14, color: "#F2C14E" },
  { id: 4, tag: "產業", title: b("獨立設計師在募資平台的新趨勢", "New trends for indie designers on crowdfunding"), date: "11/20", ageDays: 40, color: "#2FA39A" },
];

export const comments = [
  { id: 1, user: "阿凱", text: b("第一次玩就上手，交易環節超有趣！", "Easy to learn, trading is a blast!"), likes: 42, time: "2h" },
  { id: 2, user: "Momo", text: b("四人局最剛好，建議搭配擴充。", "Best at four. Pair it with the expansion."), likes: 18, time: "5h" },
  { id: 3, user: "小熊", text: b("運氣成分偏高，但氣氛很好。", "A bit luck-heavy, but great vibes."), likes: 7, time: "1d" },
];

export const posts = [
  { id: 1, board: "新手討論", title: b("第一次買桌遊該選哪一款？", "First board game purchase?"), user: "新手小白", replies: 34, likes: 56, ageDays: 1 },
  { id: 2, board: "規則問答", title: b("卡坦島強盜可以放回沙漠嗎？", "Can the robber return to desert in Catan?"), user: "規則王", replies: 12, likes: 21, ageDays: 6 },
  { id: 3, board: "自製遊戲", title: b("我做了一款 15 分鐘的卡牌遊戲，求試玩", "Made a 15-min card game, need playtesters"), user: "Designer_J", replies: 27, likes: 48, ageDays: 20 },
  { id: 4, board: "二手交易", title: b("[出售] 瘟疫危機 全擴充 9 成新", "[Sell] Pandemic with all expansions"), user: "賣家A", replies: 5, likes: 3, ageDays: 70 },
];

export const funds = [
  { id: 1, name: b("星海行商", "Star Traders"), emoji: "🚀", goal: 800000, raised: 1260000, days: 12, color: "#5B8DEF", ageDays: 25 },
  { id: 2, name: b("貓咪咖啡廳", "Cat Café"), emoji: "🐱", goal: 300000, raised: 187000, days: 21, color: "#E56B9B", ageDays: 9 },
  { id: 3, name: b("龍脈", "Dragon Veins"), emoji: "🐉", goal: 1000000, raised: 412000, days: 30, color: "#6C8CF0", ageDays: 2 },
];

export const groups = [
  { id: 1, game: b("卡坦島", "Catan"), place: b("台北・信義", "Taipei · Xinyi"), when: "12/06 14:00", kind: "桌遊", region: "台北", inHours: 5, seats: 4, joined: 3, host: "阿凱" },
  { id: 2, game: b("密碼領域", "Codenames"), place: b("台中・西區", "Taichung · West"), when: "12/07 19:00", kind: "桌遊", region: "台中", inHours: 52, seats: 8, joined: 5, host: "Momo" },
  { id: 3, game: b("幽港迷城", "Gloomhaven"), place: b("線上・語音", "Online · Voice"), when: "12/08 20:00", kind: "TRPG", region: "線上", inHours: 130, seats: 4, joined: 2, host: "小熊" },
  { id: 4, game: b("秋季桌遊市集", "Autumn Board Game Market"), place: b("台北・華山", "Taipei · Huashan"), when: "12/14 11:00", kind: "桌遊市集", region: "台北", inHours: 200, seats: 120, joined: 64, host: "桌遊小舖" },
  { id: 5, game: b("新手桌遊設計工作坊", "Board Game Design Workshop"), place: b("台中・西區", "Taichung · West"), when: "12/15 14:00", kind: "設計工作坊", region: "台中", inHours: 230, seats: 20, joined: 17, host: "Kira" },
];

export const learn = {
  host: [
    { title: b("5 分鐘開場流程", "5-min opening flow"), items: b("歡迎→選角色→講規則重點→試玩一輪", "Welcome → pick roles → key rules → practice round") },
    { title: b("控場話術", "Table talk"), items: b("拉回主題、安撫落後者、平衡發言", "Refocus, comfort trailing players, balance voices") },
    { title: b("教學順序建議", "Teaching order"), items: b("先講目標，再講回合，最後講例外", "Goal first, turn flow next, exceptions last") },
  ],
  cards: [
    { front: b("回合流程", "Turn flow"), back: b("1 擲骰 → 2 收資源 → 3 交易 → 4 建設", "1 Roll → 2 Collect → 3 Trade → 4 Build") },
    { front: b("勝利條件", "Victory"), back: b("率先取得 10 分", "First to 10 points") },
    { front: b("強盜規則", "Robber"), back: b("擲出 7：超過 7 張須棄牌，移動強盜", "Roll 7: discard over 7 cards, move the robber") },
    { front: b("建設花費", "Build costs"), back: b("道路 木+磚；村莊 木+磚+羊+麥", "Road: wood+brick; Village: wood+brick+sheep+wheat") },
  ],
};

export const stories = {
  larp: [
    { id: 1, title: b("王城的最後一夜", "Last Night of the Citadel"), meta: b("12 人・4 小時", "12 ppl · 4h"), emoji: "🏰", color: "#9B7BE8" },
    { id: 2, title: b("賽博刺客", "Cyber Assassin"), meta: b("8 人・3 小時", "8 ppl · 3h"), emoji: "🤖", color: "#2FA39A" },
  ],
  murder: [
    { id: 1, title: b("雨夜山莊", "Rainy Night Manor"), meta: b("6 人・硬核推理", "6 ppl · hardcore"), emoji: "🌧️", color: "#5B8DEF" },
    { id: 2, title: b("戲班驚魂", "Opera Troupe Terror"), meta: b("7 人・情感機制", "7 ppl · emotional"), emoji: "🎭", color: "#6C8CF0" },
    { id: 3, title: b("最後的晚餐", "The Last Supper"), meta: b("5 人・歡樂", "5 ppl · fun"), emoji: "🍷", color: "#F2C14E" },
  ],
  trpg: [
    { id: 1, title: b("失落神殿的回聲", "Echoes of the Lost Temple"), meta: b("by 墨羽・5E", "by Moyu · 5E"), emoji: "🗿", color: "#D7863D" },
    { id: 2, title: b("霓虹夜行者", "Neon Nightwalker"), meta: b("by Kira・自製系統", "by Kira · homebrew"), emoji: "🌃", color: "#9B7BE8" },
  ],
};

export const venues = [
  { id: 1, name: b("骰子森林桌遊店", "Dice Forest"), city: "台北", address: b("信義區松高路 12 號", "12 Songgao Rd, Xinyi"), tags: ["策略", "家庭", "可包場"], emoji: "🌲", color: "#2FA39A", rating: 4.6, votes: 128 },
  { id: 2, name: b("夜貓劇本殺館", "Night Cat Mystery"), city: "台北", address: b("中山區林森北路 88 號", "88 Linsen N Rd, Zhongshan"), tags: ["劇本殺", "推理"], emoji: "🐈‍⬛", color: "#6C8CF0", rating: 4.4, votes: 86 },
  { id: 3, name: b("龍巢冒險者酒館", "Dragon's Den Tavern"), city: "台中", address: b("西區公益路 200 號", "200 Gongyi Rd, West"), tags: ["TRPG", "奇幻"], emoji: "🐲", color: "#9B7BE8", rating: 4.8, votes: 64 },
  { id: 4, name: b("小熊桌遊咖啡", "Little Bear Café"), city: "高雄", address: b("前鎮區中山三路 5 號", "5 Zhongshan 3rd Rd, Qianzhen"), tags: ["親子", "輕度"], emoji: "🧸", color: "#F2C14E", rating: 4.2, votes: 41 },
];

export type Listing = { id: number; kind: string; name: Bi; city: string; tags: string[]; bio: Bi; emoji: string; color: string };
const L = (id: number, kind: string, zh: string, en: string, city: string, tags: string[], bz: string, be: string, emoji: string, color: string): Listing => ({ id, kind, name: b(zh, en), city, tags, bio: b(bz, be), emoji, color });
export const listings: Listing[] = [
  L(1, "murder", "雨夜山莊", "Rainy Night Manor", "台北", ["硬核", "6人"], "經典本格推理，適合進階玩家。", "Classic whodunit for veterans.", "🌧️", "#5B8DEF"),
  L(2, "murder", "戲班驚魂", "Opera Troupe Terror", "台北", ["情感", "7人"], "情感沉浸型劇本。", "Emotional immersive script.", "🎭", "#6C8CF0"),
  L(3, "trpg", "失落神殿的回聲", "Echoes of the Lost Temple", "線上", ["5E", "奇幻"], "適合新手的 5E 冒險。", "Beginner-friendly 5E adventure.", "🗿", "#D7863D"),
  L(4, "host", "阿凱", "Kai", "台北", ["劇本殺", "TRPG", "新手友善"], "三年主持經驗，擅長帶新手。", "3 years hosting; great with beginners.", "🎙️", "#F2C14E"),
  L(5, "host", "Momo", "Momo", "台中", ["桌遊教學", "派對"], "桌遊教學與活動主持。", "Board game teaching and event hosting.", "🎤", "#E56B9B"),
  L(6, "designer", "墨羽", "Moyu", "線上", ["TRPG", "卡牌"], "獨立桌遊設計師，作品《失落神殿》。", "Indie designer of Lost Temple.", "✒️", "#9B7BE8"),
  L(7, "designer", "Kira", "Kira", "台北", ["自製系統", "科幻"], "專注科幻 TRPG 規則設計。", "Sci-fi TRPG rules designer.", "🛰️", "#2FA39A"),
  L(8, "studio", "星海工作室", "Starsea Studio", "台北", ["募資", "策略"], "《星海行商》發行團隊。", "Publisher of Star Traders.", "🚀", "#5B8DEF"),
  L(9, "studio", "貓咪日常", "Cat Daily", "新北", ["親子", "輕度"], "主打可愛風親子桌遊。", "Cute family-friendly games.", "🐱", "#E56B9B"),
];

export const boards = ["全部", "新手討論", "規則問答", "自製遊戲", "二手交易", "揪團閒聊"];

export const pnp = [
  { id: 1, title: b("卡坦島：海盜擴充", "Catan: Pirates"), game: "catan", kind: b("擴充", "Expansion"), difficulty: 2, tags: ["擴充", "列印"], emoji: "🏴‍☠️", color: "#D7863D", author: "Moyu", type: "expansion", url: "https://boardgamegeek.com/" },
  { id: 2, title: b("密碼領域：自製詞庫", "Codenames: Custom Words"), game: "codenames", kind: b("詞庫", "Word pack"), difficulty: 1, tags: ["詞庫", "派對"], emoji: "📝", color: "#6C8CF0", author: "Kira", type: "expansion", url: "https://boardgamegeek.com/" },
  { id: 3, title: b("瘟疫危機：新角色卡", "Pandemic: New Roles"), game: "pandemic", kind: b("角色卡", "Role cards"), difficulty: 3, tags: ["角色", "合作"], emoji: "🧑‍⚕️", color: "#2FA39A", author: "阿凱", type: "expansion", url: "https://boardgamegeek.com/" },
  { id: 4, title: b("迷你牌：小村莊建設", "Mini Village Builder"), game: "", kind: b("整款桌遊", "Full game"), difficulty: 2, tags: ["整款", "雙人", "9 張牌"], emoji: "🏘️", color: "#E8708A", author: "Moyu", type: "whole", url: "https://boardgamegeek.com/" },
  { id: 5, title: b("單頁地城探險", "One-page Dungeon Crawl"), game: "", kind: b("整款桌遊", "Full game"), difficulty: 1, tags: ["整款", "單人", "骰子"], emoji: "🗝️", color: "#9B7BE8", author: "Kira", type: "whole", url: "https://boardgamegeek.com/" },
];

export const releases = [
  { id: 1, name: b("星海行商 2", "Star Traders 2"), emoji: "🚀", color: "#5B8DEF", date: "2027-01-20", publisher: "星海工作室", blurb: b("太空貿易續作，新增派系與事件牌。", "Space trading sequel with factions and events.") },
  { id: 2, name: b("貓咪咖啡廳", "Cat Café"), emoji: "🐱", color: "#E56B9B", date: "2027-02-09", publisher: "貓咪日常", blurb: b("經營可愛貓咪咖啡廳的輕度遊戲。", "A light cat-café management game.") },
  { id: 3, name: b("龍脈", "Dragon Veins"), emoji: "🐉", color: "#6C8CF0", date: "2027-03-11", publisher: "獨立團隊", blurb: b("東方奇幻區域控制遊戲。", "Eastern fantasy area-control.") },
];

/** 範例統計（後端未連線時使用） */
export const baseStats: Record<string, { likes: number; favs: number; views: number }> = {
  "game:catan": { likes: 320, favs: 210, views: 5200 }, "game:pandemic": { likes: 180, favs: 260, views: 3100 },
  "game:codenames": { likes: 410, favs: 150, views: 6400 }, "game:wingspan": { likes: 290, favs: 340, views: 4300 },
  "game:gloomhaven": { likes: 150, favs: 380, views: 2500 }, "game:dixit": { likes: 230, favs: 120, views: 2900 },
  "game:script-m1": { likes: 120, favs: 90, views: 1500 }, "game:script-m2": { likes: 210, favs: 160, views: 2400 }, "game:script-m3": { likes: 80, favs: 60, views: 900 }, "game:script-m4": { likes: 60, favs: 40, views: 700 },
  "game:script-t1": { likes: 95, favs: 110, views: 1300 }, "game:script-t2": { likes: 70, favs: 85, views: 800 }, "game:script-t3": { likes: 55, favs: 50, views: 600 },
  "game:pnp-1": { likes: 140, favs: 130, views: 2100 }, "game:pnp-2": { likes: 90, favs: 70, views: 1200 }, "game:pnp-3": { likes: 60, favs: 55, views: 900 }, "game:pnp-4": { likes: 170, favs: 200, views: 2800 }, "game:pnp-5": { likes: 100, favs: 120, views: 1700 },
  "venue:1": { likes: 88, favs: 120, views: 1800 }, "venue:2": { likes: 140, favs: 70, views: 2600 },
  "venue:3": { likes: 95, favs: 110, views: 1400 }, "venue:4": { likes: 60, favs: 45, views: 900 },
};

export const gear = [
  { id: 1, name: b("卡坦島 3D 列印港口擴充", "Catan 3D-printed harbors"), kind: "3D 列印", game: "catan", price: 280, vendor: "Moyu 工作室", url: "https://www.printables.com/", emoji: "⚓", color: "#D7863D" },
  { id: 2, name: b("通用卡牌收納盒（含分隔）", "Universal card organizer"), kind: "收納", game: "", price: 450, vendor: "桌遊小舖", url: "https://shopee.tw/", emoji: "🧰", color: "#3FA7A0" },
  { id: 3, name: b("Meeple 木製玩家棋（8 色 40 入）", "Wooden meeples (8 colors)"), kind: "棋子配件", game: "", price: 120, vendor: "木頭人", url: "https://shopee.tw/", emoji: "🪵", color: "#F28C38" },
  { id: 4, name: b("標準尺寸牌套（100 入）", "Card sleeves (100)"), kind: "牌套", game: "", price: 90, vendor: "桌遊小舖", url: "https://shopee.tw/", emoji: "🃏", color: "#6C8CF0" },
  { id: 5, name: b("展翅翱翔 3D 鳥蛋與食物 Token", "Wingspan eggs & food tokens"), kind: "3D 列印", game: "wingspan", price: 350, vendor: "Kira Lab", url: "https://www.printables.com/", emoji: "🥚", color: "#E8708A" },
  { id: 6, name: b("防滑桌墊（90×60）", "Playmat 90×60"), kind: "桌墊", game: "", price: 690, vendor: "墊子工坊", url: "https://shopee.tw/", emoji: "🟩", color: "#2FA39A" },
];

export const hosts = [
  { id: 1, name: "阿凱", kind: "teach", region: "台北", price: 600, rating: 4.9, sessions: 120, games: ["卡坦島", "展翅翱翔", "瘟疫危機"], slots: ["週末下午", "平日晚上"], bio: b("專業桌遊教學，擅長 3 分鐘講完規則。", "Rules in 3 minutes, patient teacher.") },
  { id: 2, name: "Momo", kind: "murder", region: "台中", price: 400, rating: 4.8, sessions: 86, games: ["劇本殺：雨夜山莊", "劇本殺：民國謎案"], slots: ["週五晚上", "週末全天"], bio: b("劇本殺資深 DM，氣氛控場一流。", "Veteran murder-mystery DM.") },
  { id: 3, name: "小熊", kind: "trpg", region: "線上", price: 500, rating: 4.7, sessions: 64, games: ["D&D 5e", "克蘇魯的呼喚"], slots: ["平日晚上", "週日下午"], bio: b("TRPG GM，新手團專長。", "TRPG GM, beginner-friendly campaigns.") },
  { id: 4, name: "Kira", kind: "teach", region: "高雄", price: 500, rating: 4.6, sessions: 41, games: ["密碼領域", "Dixit", "幽港迷城"], slots: ["週末全天"], bio: b("到店或外燴教學，適合公司活動。", "On-site teaching for events.") },
  { id: 5, name: "Lynn", kind: "murder", region: "台北", price: 450, rating: 4.9, sessions: 150, games: ["劇本殺：深海迷航", "劇本殺：校園怪談"], slots: ["平日晚上", "週末晚上"], bio: b("可帶領 6–8 人沉浸式劇本殺。", "Immersive murder mystery for 6–8.") },
];

export const scripts = [
  { id: "m1", kind: "murder", name: b("雨夜山莊", "Rainy Night Manor"), players: "6", duration: 240, difficulty: 2, price: 0, author: "Momo", url: "https://example.com/", emoji: "🌧️", color: "#6C8CF0", ageDays: 6, tags: ["推理", "古風"] },
  { id: "m2", kind: "murder", name: b("民國謎案", "Republic Mystery"), players: "7", duration: 300, difficulty: 3, price: 480, author: "Lynn", url: "https://example.com/", emoji: "🎩", color: "#E8708A", ageDays: 20, tags: ["推理", "還原"] },
  { id: "m3", kind: "murder", name: b("深海迷航", "Lost in the Deep"), players: "5", duration: 210, difficulty: 2, price: 360, author: "Lynn", url: "https://example.com/", emoji: "🐙", color: "#2FA39A", ageDays: 90, tags: ["恐怖", "情感"] },
  { id: "m4", kind: "murder", name: b("校園怪談", "Campus Ghost Story"), players: "6", duration: 180, difficulty: 1, price: 0, author: "阿凱", url: "https://example.com/", emoji: "🏫", color: "#F2C14E", ageDays: 400, tags: ["新手", "恐怖"] },
  { id: "t1", kind: "trpg", name: b("新手村的第一夜", "First Night in Starter Village"), players: "3–5", duration: 180, difficulty: 1, price: 0, author: "小熊", url: "https://example.com/", emoji: "🏕️", color: "#F28C38", ageDays: 3, tags: ["D&D 5e", "新手"] },
  { id: "t2", kind: "trpg", name: b("霧港的低語", "Whispers of Fog Harbor"), players: "4", duration: 240, difficulty: 3, price: 320, author: "小熊", url: "https://example.com/", emoji: "⚓", color: "#9B7BE8", ageDays: 45, tags: ["克蘇魯", "調查"] },
  { id: "t3", kind: "trpg", name: b("龍脈之戰（單元劇）", "Dragon Vein (one-shot)"), players: "4–6", duration: 210, difficulty: 2, price: 150, author: "Kira", url: "https://example.com/", emoji: "🐉", color: "#D7863D", ageDays: 150, tags: ["D&D 5e", "戰鬥"] },
];
