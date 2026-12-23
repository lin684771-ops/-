"use client";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { useGames, useLive, fetchNews, fetchThreads, Thread } from "@/lib/api";
import { news as mockNews, posts as mockPosts, scripts, pnp } from "@/lib/data";
import { useMarks } from "@/lib/marks";
import { GameCard, Reveal } from "@/components/ui";
import Board from "@/components/Board";

const quick: [string, string, string, string][] = [["/games", "桌遊與劇本", "Games & scripts", "#F28C38"], ["/groups", "活動・揪團", "Events", "#E8708A"], ["/learn", "學規則", "Learn rules", "#3FA7A0"], ["/table", "桌遊助手", "Game helper", "#6C8CF0"], ["/hosts", "預約主持人", "Book a host", "#F2C14E"]];

export default function Home() {
  const { t, lang } = useI18n();
  const { games } = useGames();
  const { L } = useI18n();
  const { data: news } = useLive(fetchNews, mockNews);
  const { data: threads } = useLive<Thread[]>(fetchThreads, mockPosts.map((p) => ({ id: p.id, board: p.board, title: p.title.zh, user: p.user, replies: p.replies, likes: p.likes })));
  const { stat } = useMarks(); const zh = lang === "zh";
  const hotGames = [...games].sort((a, b) => stat("game", b.id).views - stat("game", a.id).views).slice(0, 3);
  const free = [
    ...scripts.filter((s) => s.price === 0).map((s) => ({ key: "s" + s.id, kind: s.kind === "murder" ? (zh ? "劇本殺" : "Murder") : "TRPG", name: L(s.name), href: s.kind === "murder" ? "/murder" : "/trpg", views: stat("game", "script-" + s.id).views, emoji: s.emoji })),
    ...pnp.map((p) => ({ key: "p" + p.id, kind: p.type === "whole" ? (zh ? "PnP 整款" : "PnP game") : (zh ? "PnP 擴充" : "PnP add-on"), name: L(p.title), href: "/pnp", views: stat("game", "pnp-" + p.id).views, emoji: p.emoji })),
  ].sort((a, b) => b.views - a.views).slice(0, 6);
  const hotPosts = [...threads].sort((a, b) => b.likes + b.replies - (a.likes + a.replies)).slice(0, 3);
  return (
    <>
      <section className="px-4 pb-6 pt-4 sm:px-5">
        <div className="mx-auto mb-8 max-w-2xl">
          <button onClick={() => window.dispatchEvent(new Event("open-search"))} className="card flex w-full items-center gap-3 px-5 py-4 text-left text-muted hover:border-gold">
            <span className="text-xl">🔍</span><span className="flex-1">{t("search")}</span><kbd className="hidden rounded bg-line px-2 py-0.5 text-xs sm:inline">⌘K</kbd>
          </button>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
            {quick.map(([h, zh, en, c]) => <Link key={h} href={h} className="chip !rounded-2xl !py-3 text-center !text-sm font-bold" style={{ borderColor: c }}>{lang === "zh" ? zh : en}</Link>)}
          </div>
        </div>
        <p className="mb-4 text-center text-sm text-muted">{lang === "zh" ? "你是一隻小小的 meeple，眼前是一整張巨大的桌遊世界。或擲骰，走一趟看看。" : "Or roll the dice and wander."}</p>
        <Board />
      </section>
      <section className="mx-auto grid max-w-7xl gap-6 px-4 pt-10 sm:px-5 lg:grid-cols-2">
        <Reveal><div className="card h-full p-5">
          <div className="mb-3 flex items-center justify-between"><h2 className="display text-2xl font-bold">📰 {zh ? "新聞版" : "News"}</h2><Link href="/news" className="text-sm underline">{t("more")}</Link></div>
          <div className="divide-y divide-line">{news.slice(0, 4).map((n) => <Link key={n.id} href="/news" className="flex items-start gap-3 py-3 transition-colors hover:text-gold"><span className="rounded-full border px-2 text-xs" style={{ borderColor: n.color }}>{n.tag}</span><span className="flex-1 font-medium leading-snug">{L(n.title)}</span><span className="text-xs text-muted">{n.date}</span></Link>)}</div>
        </div></Reveal>
        <Reveal delay={.08}><div className="card h-full p-5">
          <div className="mb-3 flex items-center justify-between"><h2 className="display text-2xl font-bold">🔥 {zh ? "熱門版" : "Trending"}</h2><Link href="/forum" className="text-sm underline">{t("more")}</Link></div>
          <p className="mb-1 text-xs text-muted">{zh ? "熱門貼文" : "Posts"}</p>
          <div className="divide-y divide-line">{hotPosts.map((p) => <Link key={p.id} href="/forum" className="flex items-start gap-3 py-2.5 transition-colors hover:text-gold"><span className="flex-1 leading-snug">{p.title}</span><span className="whitespace-nowrap text-xs text-muted">🤍 {p.likes} · 💬 {p.replies}</span></Link>)}</div>
          <p className="mb-1 mt-3 text-xs text-muted">{zh ? "熱門桌遊（瀏覽最高）" : "Games (most viewed)"}</p>
          <div className="flex flex-wrap gap-2">{hotGames.map((g, i) => <Link key={g.id} href={`/games/${g.id}`} className="chip on">{i + 1}. {L(g.name)}</Link>)}</div>
        </div></Reveal>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-6 pt-6 sm:px-5">
        <Reveal><div className="card p-5">
          <div className="mb-3 flex items-center justify-between"><h2 className="display text-2xl font-bold">🆓 {zh ? "免費熱門" : "Free & Trending"}</h2><Link href="/murder" className="text-sm underline">{t("more")}</Link></div>
          <p className="mb-3 text-xs text-muted">{zh ? "免費劇本與 PnP 桌遊／擴充，依瀏覽數排序。" : "Free scripts and PnP games, by views."}</p>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{free.map((f, i) => <Link key={f.key} href={f.href} className="flex items-center gap-3 rounded-2xl border border-line p-3 transition-colors hover:border-gold"><span className="display w-6 text-center text-xl text-gold">{i + 1}</span><span className="text-2xl">{f.emoji}</span><span className="min-w-0 flex-1"><b className="block truncate">{f.name}</b><span className="text-xs text-muted">{f.kind} · 👁 {f.views}</span></span></Link>)}</div>
        </div></Reveal>
      </section>
    </>
  );
}
