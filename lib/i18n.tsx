"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Lang = "zh" | "en";
export type Bi = { zh: string; en: string };

const dict: Record<string, Bi> = {
  brand: { zh: "揪式桌遊", en: "JieShi Games" },
  "nav.home": { zh: "首頁", en: "Home" },
  "nav.new": { zh: "新作", en: "New" },
  "nav.more": { zh: "更多", en: "More" },
  "nav.venues": { zh: "桌遊店", en: "Stores" },
  "nav.dir": { zh: "人與作品", en: "Directory" },
  "nav.pnp": { zh: "PnP 設計", en: "PnP Lab" },
  "nav.games": { zh: "桌遊", en: "Games" },
  "nav.news": { zh: "新聞", en: "News" },
  "nav.learn": { zh: "教學", en: "Learn" },
  "nav.forum": { zh: "論壇", en: "Forum" },
  "nav.fund": { zh: "募資", en: "Crowdfund" },
  "nav.groups": { zh: "揪團", en: "Meetups" },
  "nav.tools": { zh: "工具", en: "Tools" },
  "nav.story": { zh: "劇本", en: "Stories" },
  "nav.login": { zh: "登入", en: "Sign in" },
  search: { zh: "搜尋桌遊、留言、貼文…", en: "Search games, comments, posts…" },
  "hero.a": { zh: "揪人，", en: "Gather," },
  "hero.b": { zh: "開桌。", en: "Roll." },
  "hero.sub": { zh: "桌遊資料庫、教學速查、擲骰計分、語音主持，一站搞定。", en: "Game database, quick-rules, dice, scoring and voice hosting — all in one." },
  "hero.cta1": { zh: "探索桌遊", en: "Explore games" },
  "hero.cta2": { zh: "我要揪團", en: "Start a meetup" },
  hot: { zh: "熱門桌遊", en: "Trending games" },
  latest: { zh: "最新消息", en: "Latest news" },
  more: { zh: "查看全部", en: "View all" },
  buy: { zh: "購買連結", en: "Buy" },
  video: { zh: "介紹影片", en: "Intro video" },
  rate: { zh: "我要評分", en: "Rate it" },
  comments: { zh: "留言", en: "Comments" },
  topPinned: { zh: "最高讚置頂", en: "Top liked" },
  send: { zh: "送出", en: "Post" },
  placeholder: { zh: "說點什麼…", en: "Say something…" },
  filterTags: { zh: "標籤篩選", en: "Filter by tag" },
  all: { zh: "全部", en: "All" },
  players: { zh: "人數", en: "Players" },
  time: { zh: "時間", en: "Time" },
  min: { zh: "分", en: "min" },
  raised: { zh: "已募資", en: "Raised" },
  daysLeft: { zh: "天結束", en: "days left" },
  join: { zh: "我要參加", en: "Join" },
  joined: { zh: "已報名", en: "Joined" },
  host: { zh: "主持人", en: "Host" },
  roll: { zh: "擲骰", en: "Roll" },
  history: { zh: "擲骰紀錄", en: "Roll history" },
  addPlayer: { zh: "新增玩家", en: "Add player" },
  reset: { zh: "重置", en: "Reset" },
  mute: { zh: "禁言", en: "Mute" },
  unmute: { zh: "解除", en: "Unmute" },
  "learn.host": { zh: "主持人懶人包", en: "Host cheat-sheets" },
  "learn.card": { zh: "教學速查卡", en: "Quick-reference cards" },
  flip: { zh: "點擊翻面", en: "Tap to flip" },
  email: { zh: "電子郵件", en: "Email" },
  password: { zh: "密碼", en: "Password" },
  google: { zh: "使用 Google 登入", en: "Continue with Google" },
  preview: { zh: "預覽版・資料為範例", en: "Preview · sample data" },
};

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: string) => string; L: (b: Bi) => string }>({
  lang: "zh", setLang: () => {}, t: (k) => k, L: (b) => b.zh,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("zh");
  useEffect(() => {
    try { const s = localStorage.getItem("lang"); if (s === "en" || s === "zh") setLangState(s); } catch {}
  }, []);
  const setLang = (l: Lang) => { setLangState(l); try { localStorage.setItem("lang", l); } catch {} document.documentElement.lang = l === "zh" ? "zh-Hant" : "en"; };
  const t = (k: string) => dict[k]?.[lang] ?? k;
  const L = (b: Bi) => b[lang];
  return <Ctx.Provider value={{ lang, setLang, t, L }}>{children}</Ctx.Provider>;
}
export const useI18n = () => useContext(Ctx);
