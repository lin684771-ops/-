"use client";
import { useState } from "react";
import { venues as mock } from "@/lib/data";
import { useLive, fetchVenues, reviewVenue } from "@/lib/api";
import { supabaseReady } from "@/lib/supabase/client";
import { useI18n } from "@/lib/i18n";
import { PageHead, Reveal, Tilt, DataNote, MarkButtons, SortChips, FilterPanel, Row } from "@/components/ui";
import { useMarks } from "@/lib/marks";
import SectionTabs from "@/components/SectionTabs";

export default function Venues() {
  const { L, lang } = useI18n();
  const { data, live, loading, reload } = useLive<any[]>(fetchVenues, mock);
  const [q, setQ] = useState(""); const [city, setCity] = useState(""); const [sort, setSort] = useState("default");
  const { stat, bump } = useMarks();
  const [mine, setMine] = useState<Record<number, number>>({}); const [open, setOpen] = useState<number | null>(null);
  const cities = Array.from(new Set(data.map((v) => v.city)));
  const list = data.filter((v) => (!city || v.city === city) && (L(v.name) + v.tags.join("")).toLowerCase().includes(q.toLowerCase())).sort((a, b) => sort === "default" ? 0 : stat("venue", b.id)[sort as "likes" | "favs" | "views"] - stat("venue", a.id)[sort as "likes" | "favs" | "views"]);
  const rate = (id: number, s: number) => { setMine({ ...mine, [id]: s }); if (supabaseReady) reviewVenue(id, s).then(reload); };
  return (
    <>
      <PageHead title={lang === "zh" ? "桌遊店" : "Game Stores"} sub={lang === "zh" ? "找店、看評價、給評分" : "Find stores, read reviews, rate"} note={<DataNote live={live} loading={loading} />} />
      <SectionTabs set="find" />
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <div className="card mb-3 flex items-center gap-2 px-4 py-2.5"><span>🔍</span><input value={q} onChange={(e) => setQ(e.target.value)} placeholder={lang === "zh" ? "搜尋店名或標籤…" : "Search stores or tags…"} className="flex-1 bg-transparent outline-none" /></div>
        <FilterPanel count={(city ? 1 : 0) + (sort !== "default" ? 1 : 0)}>
          <Row label={lang === "zh" ? "地區" : "Area"}><button className={`chip ${!city ? "on" : ""}`} onClick={() => setCity("")}>{lang === "zh" ? "全部" : "All"}</button>{cities.map((c) => <button key={c} className={`chip ${city === c ? "on" : ""}`} onClick={() => setCity(c)}>{c}</button>)}</Row>
          <SortChips value={sort} onChange={setSort} />
        </FilterPanel>
        <div className="grid gap-5 sm:grid-cols-2">
          {list.map((v, i) => (
            <Reveal key={v.id} delay={i * .05} onEnter={() => bump("venue", v.id)}><Tilt><div className="card glow-border flex min-w-0 gap-3 p-4 sm:gap-4 sm:p-5">
              <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl text-4xl" style={{ background: `linear-gradient(135deg, ${v.color}, #0B1426)` }}>{v.emoji}</div>
              <div className="min-w-0 flex-1 break-words">
                <h3 className="display text-xl font-bold">{L(v.name)}</h3>
                <p className="text-sm text-muted">📍 {v.city} · {L(v.address)}</p>
                                <div className="mt-2 flex items-center gap-2 text-sm"><span className="text-gold">★ {v.rating || "—"}</span><span className="text-muted">({v.votes})</span></div>
                <div className="mt-2"><MarkButtons kind="venue" id={v.id} showViews /></div>
                <button onClick={() => setOpen(open === v.id ? null : v.id)} className="mt-1 min-h-[36px] text-sm text-gold underline">{open === v.id ? (lang === "zh" ? "收合" : "Less") : (lang === "zh" ? "展開詳情與評分" : "Details & rate")}</button>
                {open === v.id && <div className="mt-2 space-y-2"><div className="flex flex-wrap gap-1">{v.tags.map((t: string) => <span key={t} className="rounded-full border border-line px-2 text-xs text-muted">{t}</span>)}</div>
                <div className="mt-2 flex flex-wrap items-center gap-x-2 text-sm"><span className="text-gold">★ {v.rating || "—"}</span><span className="text-muted">({v.votes})</span>
                  <span className="flex">{[1, 2, 3, 4, 5].map((s) => <button key={s} onClick={() => rate(v.id, s)} className={`px-0.5 text-xl ${s <= (mine[v.id] ?? 0) ? "text-gold" : "text-line"}`} aria-label={`rate ${s}`}>★</button>)}</span></div></div>}
              </div></div></Tilt></Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
