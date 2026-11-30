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
  { id: "pandemic", name: b("瘟疫危機", "Pandemic"), emoji: "🧪", color: "#2B8A8A", players: "2-4", time: 45, tags: ["合作", "策略"],
    desc: b("全員合作對抗全球疫情，在爆發前找出解藥。", "Work together to cure diseases before the world falls."),
    stats: { difficulty: 3, strategy: 4, luck: 2, interaction: 4, replay: 4 }, rating: 4.3, votes: 960, buy: "#", video: "#" },
  { id: "codenames", name: b("密碼領域", "Codenames"), emoji: "🕵️", color: "#D7263D", players: "4-8", time: 20, tags: ["派對", "推理", "輕度"],
    desc: b("用一個詞暗示隊友找出所有己方特務。", "Give one-word clues to find your agents."),
    stats: { difficulty: 1, strategy: 2, luck: 2, interaction: 5, replay: 5 }, rating: 4.2, votes: 2040, buy: "#", video: "#" },
  { id: "wingspan", name: b("展翅翱翔", "Wingspan"), emoji: "🦉", color: "#4A7FB5", players: "1-5", time: 60, tags: ["卡牌", "策略", "家庭"],
    desc: b("打造鳥類保護區，收集卡牌與食物，組出引擎。", "Build an aviary and chain card engines."),
    stats: { difficulty: 3, strategy: 4, luck: 2, interaction: 2, replay: 4 }, rating: 4.5, votes: 1510, buy: "#", video: "#" },
  { id: "gloomhaven", name: b("幽港迷城", "Gloomhaven"), emoji: "⚔️", color: "#6B3FA0", players: "1-4", time: 120, tags: ["重度", "合作", "策略"],
    desc: b("史詩級戰役，角色會成長，選擇會改變世界。", "Epic campaign where choices reshape the world."),
    stats: { difficulty: 5, strategy: 5, luck: 2, interaction: 3, replay: 5 }, rating: 4.7, votes: 780, buy: "#", video: "#" },
  { id: "dixit", name: b("妙語說書人", "Dixit"), emoji: "🎨", color: "#E56B9B", players: "3-6", time: 30, tags: ["派對", "家庭", "輕度"],
    desc: b("用畫面說故事，讓部分人猜中就是成功。", "Tell stories with art; be clear but not too clear."),
    stats: { difficulty: 1, strategy: 1, luck: 3, interaction: 5, replay: 4 }, rating: 4.1, votes: 1120, buy: "#", video: "#" },
];

export const news = [
  { id: 1, tag: "新品", title: b("《展翅翱翔》亞洲版新擴充確認發售", "Wingspan Asia expansion confirmed"), date: "11/28", color: "#4A7FB5" },
  { id: 2, tag: "活動", title: b("台北桌遊展 2027 售票開跑", "Taipei Board Game Expo 2027 tickets open"), date: "11/26", color: "#D7263D" },
  { id: 3, tag: "評測", title: b("本月最值得入手的五款輕度遊戲", "Five light games worth buying this month"), date: "11/24", color: "#F2B134" },
  { id: 4, tag: "產業", title: b("獨立設計師在募資平台的新趨勢", "New trends for indie designers on crowdfunding"), date: "11/20", color: "#2B8A8A" },
];

export const comments = [
  { id: 1, user: "阿凱", text: b("第一次玩就上手，交易環節超有趣！", "Easy to learn, trading is a blast!"), likes: 42, time: "2h" },
  { id: 2, user: "Momo", text: b("四人局最剛好，建議搭配擴充。", "Best at four. Pair it with the expansion."), likes: 18, time: "5h" },
  { id: 3, user: "小熊", text: b("運氣成分偏高，但氣氛很好。", "A bit luck-heavy, but great vibes."), likes: 7, time: "1d" },
];

export const posts = [
  { id: 1, board: "新手討論", title: b("第一次買桌遊該選哪一款？", "First board game purchase?"), user: "新手小白", replies: 34, likes: 56 },
  { id: 2, board: "規則問答", title: b("卡坦島強盜可以放回沙漠嗎？", "Can the robber return to desert in Catan?"), user: "規則王", replies: 12, likes: 21 },
  { id: 3, board: "自製遊戲", title: b("我做了一款 15 分鐘的卡牌遊戲，求試玩", "Made a 15-min card game, need playtesters"), user: "Designer_J", replies: 27, likes: 48 },
  { id: 4, board: "二手交易", title: b("[出售] 瘟疫危機 全擴充 9 成新", "[Sell] Pandemic with all expansions"), user: "賣家A", replies: 5, likes: 3 },
];

export const funds = [
  { id: 1, name: b("星海行商", "Star Traders"), emoji: "🚀", goal: 800000, raised: 1260000, days: 12, color: "#4A7FB5" },
  { id: 2, name: b("貓咪咖啡廳", "Cat Café"), emoji: "🐱", goal: 300000, raised: 187000, days: 21, color: "#E56B9B" },
  { id: 3, name: b("龍脈", "Dragon Veins"), emoji: "🐉", goal: 1000000, raised: 412000, days: 30, color: "#D7263D" },
];

export const groups = [
  { id: 1, game: b("卡坦島", "Catan"), place: b("台北・信義", "Taipei · Xinyi"), when: "12/06 14:00", seats: 4, joined: 3, host: "阿凱" },
  { id: 2, game: b("密碼領域", "Codenames"), place: b("台中・西區", "Taichung · West"), when: "12/07 19:00", seats: 8, joined: 5, host: "Momo" },
  { id: 3, game: b("幽港迷城", "Gloomhaven"), place: b("線上・語音", "Online · Voice"), when: "12/08 20:00", seats: 4, joined: 2, host: "小熊" },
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
    { id: 1, title: b("王城的最後一夜", "Last Night of the Citadel"), meta: b("12 人・4 小時", "12 ppl · 4h"), emoji: "🏰", color: "#6B3FA0" },
    { id: 2, title: b("賽博刺客", "Cyber Assassin"), meta: b("8 人・3 小時", "8 ppl · 3h"), emoji: "🤖", color: "#2B8A8A" },
  ],
  murder: [
    { id: 1, title: b("雨夜山莊", "Rainy Night Manor"), meta: b("6 人・硬核推理", "6 ppl · hardcore"), emoji: "🌧️", color: "#4A7FB5" },
    { id: 2, title: b("戲班驚魂", "Opera Troupe Terror"), meta: b("7 人・情感機制", "7 ppl · emotional"), emoji: "🎭", color: "#D7263D" },
    { id: 3, title: b("最後的晚餐", "The Last Supper"), meta: b("5 人・歡樂", "5 ppl · fun"), emoji: "🍷", color: "#F2B134" },
  ],
  trpg: [
    { id: 1, title: b("失落神殿的回聲", "Echoes of the Lost Temple"), meta: b("by 墨羽・5E", "by Moyu · 5E"), emoji: "🗿", color: "#D7863D" },
    { id: 2, title: b("霓虹夜行者", "Neon Nightwalker"), meta: b("by Kira・自製系統", "by Kira · homebrew"), emoji: "🌃", color: "#6B3FA0" },
  ],
};
