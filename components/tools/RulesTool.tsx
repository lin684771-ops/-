"use client";
import { useState } from "react";
import Link from "next/link";
import { learn } from "@/lib/data";
import { useGames } from "@/lib/api";
import { useI18n } from "@/lib/i18n";

export function RulesTool() {
  const { lang, L } = useI18n(); const zh = lang === "zh";
  const { games } = useGames();
  const [q, setQ] = useState(""); const [open, setOpen] = useState<number | null>(null);
  const cards = learn.cards.filter((c) => (L(c.front) + L(c.back)).toLowerCase().includes(q.toLowerCase()));
  const hits = q ? games.filter((g) => L(g.name).toLowerCase().includes(q.toLowerCase())).slice(0, 4) : [];
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-5">
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={zh ? "查規則：回合、勝利、強盜…或輸入桌遊名" : "Search rules or a game"} className="card mb-4 w-full bg-transparent px-5 py-3 outline-none" />
      {hits.length > 0 && <div className="mb-4 flex flex-wrap gap-2">{hits.map((g) => <Link key={g.id} href={`/games/${g.id}`} className="chip on">{L(g.name)} →</Link>)}</div>}
      <p className="mb-3 text-sm text-muted">{zh ? "速查卡（範例：卡坦島）" : "Quick cards (sample: Catan)"}</p>
      <div className="grid gap-3 sm:grid-cols-2">{cards.map((c, i) => (
        <button key={i} onClick={() => setOpen(open === i ? null : i)} className="card p-4 text-left"><b className="text-lg">{L(c.front)}</b><p className={`mt-1 text-sm ${open === i ? "" : "line-clamp-1 text-muted"}`}>{L(c.back)}</p></button>))}
        {!cards.length && <p className="text-muted">{zh ? "找不到相關速查卡" : "No cards"}</p>}</div>
      <div className="mt-6 text-center"><Link href="/learn" className="btn">{zh ? "更多教學與主持速查 →" : "More tutorials →"}</Link></div>
    </div>
  );
}
