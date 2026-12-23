"use client";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { useGames } from "@/lib/api";
import { GameCard, Reveal } from "@/components/ui";
import Board from "@/components/Board";

const quick: [string, string, string, string][] = [["/games", "找桌遊", "Find games", "#F28C38"], ["/groups", "找人揪團", "Join a meetup", "#E8708A"], ["/learn", "學規則", "Learn rules", "#3FA7A0"], ["/table", "桌遊助手", "Game helper", "#6C8CF0"], ["/favorites", "我的收藏", "Favorites", "#F2C14E"]];

export default function Home() {
  const { t, lang } = useI18n();
  const { games } = useGames();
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
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-5 sm:pt-20">
        <Reveal><div className="mb-8 flex items-end justify-between"><h2 className="display text-3xl font-bold sm:text-5xl">{t("hot")}</h2><Link href="/games" className="underline">{t("more")}</Link></div></Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{games.slice(0, 3).map((g, i) => <Reveal key={g.id} delay={i * .06}><GameCard g={g} /></Reveal>)}</div>
      </section>
    </>
  );
}
