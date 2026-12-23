import type { Bi } from "./i18n";
const b = (zh: string, en: string): Bi => ({ zh, en });
export type NavGroup = { id: string; title: Bi; blurb: Bi; items: { href: string; label: Bi }[] };
export const navGroups: NavGroup[] = [
  { id: "01", title: b("資訊", "Info"), blurb: b("桌遊、劇本、新作募資、PnP、配件", "Games, scripts, crowdfunding, PnP, gear"), items: [
    { href: "/games", label: b("桌遊列表", "Games") }, { href: "/murder", label: b("劇本殺劇本", "Murder scripts") }, { href: "/trpg", label: b("TRPG 劇本", "TRPG scenarios") }, { href: "/new", label: b("新作與募資", "New & funding") }, { href: "/pnp", label: b("PnP", "PnP") }, { href: "/gear", label: b("配件", "Gear") }, { href: "/favorites", label: b("我的收藏", "Saved") } ] },
  { id: "02", title: b("找店找人", "Find"), blurb: b("桌遊店、主持人預約、活動", "Stores, host booking, events"), items: [
    { href: "/venues", label: b("桌遊店", "Stores") }, { href: "/hosts", label: b("主持人預約", "Book a host") }, { href: "/groups", label: b("活動・揪團", "Events") }, { href: "/directory", label: b("人與作品", "People & works") } ] },
  { id: "03", title: b("社群", "Community"), blurb: b("討論、新聞、學習", "Forum, news, learning"), items: [
    { href: "/forum", label: b("討論社區", "Forum") }, { href: "/news", label: b("新聞", "News") }, { href: "/learn", label: b("教學與速查卡", "Guides & cards") } ] },
  { id: "04", title: b("玩樂", "Play"), blurb: b("小遊戲、劇本殺、TRPG、Larp", "Mini games & stories"), items: [
    { href: "/play", label: b("小遊戲", "Mini games") }, { href: "/story", label: b("劇本總覽", "Stories") } ] },
  { id: "05", title: b("工具", "Tools"), blurb: b("擲骰、計分、計時、規則查詢", "Dice, score, timer, rules"), items: [
    { href: "/table", label: b("桌遊助手", "Game helper") }, { href: "/dice", label: b("線上擲骰", "Dice") }, { href: "/score", label: b("計分板", "Scoreboard") }, { href: "/voice", label: b("語音主持", "Voice host") } ] },
];
