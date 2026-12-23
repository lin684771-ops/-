import type { Bi } from "./i18n";
const b = (zh: string, en: string): Bi => ({ zh, en });
export type NavGroup = { id: string; title: Bi; blurb: Bi; items: { href: string; label: Bi }[] };
export const navGroups: NavGroup[] = [
  { id: "01", title: b("探索", "Discover"), blurb: b("桌遊、店家、新作與募資", "Games, stores, new releases"), items: [
    { href: "/games", label: b("桌遊列表", "All games") }, { href: "/venues", label: b("桌遊店", "Stores") },
    { href: "/new", label: b("新作與募資", "New & crowdfunding") }, { href: "/news", label: b("新聞", "News") }, { href: "/favorites", label: b("我的收藏夾", "My favorites") } ] },
  { id: "02", title: b("學習", "Learn"), blurb: b("教學速查與 PnP 設計", "Quick rules and PnP lab"), items: [
    { href: "/learn", label: b("教學與速查卡", "Guides & cards") }, { href: "/pnp", label: b("PnP 擴充設計", "PnP design lab") } ] },
  { id: "03", title: b("社群", "Community"), blurb: b("討論、揪團、找人", "Forum, meetups, people"), items: [
    { href: "/forum", label: b("討論社區", "Forum") }, { href: "/groups", label: b("桌遊揪團", "Meetups") }, { href: "/directory", label: b("人與作品", "People & works") } ] },
  { id: "04", title: b("玩樂", "Play"), blurb: b("小遊戲、劇本殺、TRPG、Larp", "Mini games & stories"), items: [
    { href: "/play", label: b("小遊戲（海龜湯・大地遊戲）", "Mini games") }, { href: "/story", label: b("劇本總覽", "Stories") } ] },
  { id: "05", title: b("工具", "Tools"), blurb: b("擲骰、計分、語音主持", "Dice, scoreboard, voice host"), items: [
    { href: "/table", label: b("桌遊助手（擲骰・計分・Token・規則）", "Game helper") }, { href: "/dice", label: b("線上擲骰", "Dice") }, { href: "/score", label: b("計分板", "Scoreboard") }, { href: "/voice", label: b("語音主持", "Voice host") } ] },
];
