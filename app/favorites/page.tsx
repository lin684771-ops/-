"use client";
import { useState } from "react";
import Link from "next/link";
import { venues as mockVenues } from "@/lib/data";
import { useGames, useLive, fetchVenues } from "@/lib/api";
import { useMarks } from "@/lib/marks";
import { useI18n } from "@/lib/i18n";
import { GameCard, PageHead, Empty, MarkButtons, Reveal } from "@/components/ui";
import SectionTabs from "@/components/SectionTabs";

export default function Favorites() {
  const { lang, L } = useI18n();
  const { games } = useGames();
  const { data: venues } = useLive<any[]>(fetchVenues, mockVenues);
  const { favs } = useMarks();
  const [tab, setTab] = useState<"game" | "venue">("game");
  const g = games.filter((x) => favs("game").includes(x.id));
  const v = venues.filter((x) => favs("venue").includes(String(x.id)));
  return (
    <>
      <PageHead title={lang === "zh" ? "我的收藏夾" : "My Favorites"} sub={lang === "zh" ? "在桌遊與桌遊店按下書籤即可收藏；登入後會跨裝置同步。" : "Tap the bookmark on a game or store. Sign in to sync across devices."} />
      <SectionTabs set="lib" />
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <div className="mb-6 flex gap-2">
          <button className={`chip ${tab === "game" ? "on" : ""}`} onClick={() => setTab("game")}>{lang === "zh" ? "桌遊" : "Games"} ({g.length})</button>
          <button className={`chip ${tab === "venue" ? "on" : ""}`} onClick={() => setTab("venue")}>{lang === "zh" ? "桌遊店" : "Stores"} ({v.length})</button>
        </div>
        {tab === "game" ? (g.length ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{g.map((x, i) => <Reveal key={x.id} delay={i * .05}><GameCard g={x} /></Reveal>)}</div>
          : <Empty text={lang === "zh" ? "還沒有收藏的桌遊，去逛逛吧。" : "No saved games yet."} />) : (v.length ? <div className="grid gap-5 sm:grid-cols-2">{v.map((x, i) => (
            <Reveal key={x.id} delay={i * .05}><div className="card flex gap-4 p-4"><div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl text-3xl" style={{ background: `linear-gradient(135deg, ${x.color}, #0B1426)` }}>{x.emoji}</div>
              <div className="min-w-0 flex-1"><h3 className="display text-xl font-bold">{L(x.name)}</h3><p className="text-sm text-muted">📍 {x.city} · {L(x.address)}</p><div className="mt-2"><MarkButtons kind="venue" id={x.id} showViews /></div></div></div></Reveal>))}</div>
          : <Empty text={lang === "zh" ? "還沒有收藏的桌遊店。" : "No saved stores yet."} />)}
        <div className="mt-10 text-center"><Link href={tab === "game" ? "/games" : "/venues"} className="btn">{tab === "game" ? (lang === "zh" ? "去逛桌遊" : "Browse games") : (lang === "zh" ? "去逛桌遊店" : "Browse stores")} →</Link></div>
      </div>
    </>
  );
}
