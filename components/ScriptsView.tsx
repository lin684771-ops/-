"use client";
import { useState } from "react";
import { scripts } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { useMarks } from "@/lib/marks";
import { useApproved } from "@/lib/api";
import { PageHead, AddButton, Reveal, Tilt, MarkButtons, FilterPanel, Row, SortChips, TimeChips, TimeRange, inRange } from "./ui";
import SectionTabs from "./SectionTabs";

export default function ScriptsView({ kind }: { kind: "murder" | "trpg" }) {
  const { L, lang, tx } = useI18n(); const zh = lang === "zh";
  const { stat } = useMarks();
  const [q, setQ] = useState(""); const [price, setPrice] = useState<"" | "free" | "paid">(""); const [sort, setSort] = useState("default");
  const [range, setRange] = useState<TimeRange>("all"); const [diff, setDiff] = useState(0); const [tag, setTag] = useState("");
  const extra = useApproved(kind).map((x) => ({ id: "s" + x.id, kind, name: { zh: x.title, en: x.title }, players: String(x.data.players ?? "?"), duration: +x.data.duration || 120, difficulty: +x.data.difficulty || 2, price: +x.data.price || 0, author: "投稿", url: String(x.data.url ?? "#"), emoji: kind === "murder" ? "📜" : "🎲", color: "#6C8CF0", ageDays: 0, tags: (x.data.tags ?? []) as string[] }));
  const all = [...extra, ...scripts.filter((s) => s.kind === kind)]; const tags = [...new Set(all.flatMap((s) => s.tags))];
  const list = all.filter((s) => (L(s.name) + s.tags.join("")).toLowerCase().includes(q.toLowerCase()) && (!price || (price === "free" ? s.price === 0 : s.price > 0)) && (!diff || s.difficulty === diff) && (!tag || s.tags.includes(tag)) && inRange(s.ageDays, range))
    .sort((a, b) => (sort === "default" ? 0 : stat("game", "script-" + b.id)[sort as "likes" | "favs" | "views"] - stat("game", "script-" + a.id)[sort as "likes" | "favs" | "views"]));
  const n = [price, diff, tag, range !== "all", sort !== "default"].filter(Boolean).length;
  return (
    <>
      <PageHead title={kind === "murder" ? (zh ? "劇本殺劇本" : "Murder-mystery Scripts") : (zh ? "TRPG 劇本" : "TRPG Scenarios")} sub={zh ? "免費與付費劇本資訊，購買／下載連到作者的外部頁面。" : "Free & paid scripts — links go to the author's page."} />
      <SectionTabs set="lib" />
      <AddButton href={`/create?type=${kind}`} />
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <div className="card mb-3 flex items-center gap-2 px-4 py-2.5"><span>🔍</span><input value={q} onChange={(e) => setQ(e.target.value)} placeholder={zh ? "搜尋劇本名稱或標籤…" : "Search…"} className="flex-1 bg-transparent outline-none" /></div>
        <FilterPanel count={n}>
          <Row label={zh ? "價格" : "Price"}>{([["", "全部", "All"], ["free", "免費", "Free"], ["paid", "付費", "Paid"]] as const).map(([v, zt, en]) => <button key={v} className={`chip ${price === v ? "on" : ""}`} onClick={() => setPrice(v)}>{zh ? zt : en}</button>)}</Row>
          <Row label={zh ? "難度" : "Level"}>{[1, 2, 3].map((d) => <button key={d} className={`chip ${diff === d ? "on" : ""}`} onClick={() => setDiff(diff === d ? 0 : d)}>{"★".repeat(d)}</button>)}</Row>
          <Row label={zh ? "標籤" : "Tags"}>{tags.map((x) => <button key={x} className={`chip ${tag === x ? "on" : ""}`} onClick={() => setTag(tag === x ? "" : x)}>#{tx(x)}</button>)}</Row>
          <TimeChips value={range} onChange={setRange} />
          <SortChips value={sort} onChange={setSort} />
        </FilterPanel>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((s, i) => (
          <Reveal key={s.id} delay={i * .05}><Tilt><div className="card overflow-hidden">
            <div className="relative grid h-28 place-items-center text-6xl" style={{ background: `linear-gradient(135deg, ${s.color}, #0B1426)` }}>{s.emoji}
              <span className={`absolute right-3 top-3 rounded-full px-3 py-1 text-sm font-bold ${s.price === 0 ? "bg-[#3FA7A0] text-ink" : "bg-gold text-ink"}`}>{s.price === 0 ? (zh ? "免費" : "Free") : `NT$ ${s.price}`}</span></div>
            <div className="p-4"><h3 className="display text-xl font-bold">{L(s.name)}</h3>
              <p className="text-sm text-muted">👥 {s.players} · ⏱ {Math.round(s.duration / 60 * 10) / 10}h · {"★".repeat(s.difficulty)}{"☆".repeat(3 - s.difficulty)} · by {s.author}</p>
              <div className="mt-2 flex flex-wrap gap-1">{s.tags.map((t) => <span key={t} className="rounded-full border border-line px-2 text-xs text-muted">#{tx(t)}</span>)}</div>
              <div className="mt-3 flex items-center justify-between gap-2"><MarkButtons kind="game" id={"script-" + s.id} showViews /><a href={s.url} target="_blank" rel="noopener noreferrer" className="btn btn-gold !px-4 !py-2 text-sm whitespace-nowrap">{s.price === 0 ? (zh ? "取得 ↗" : "Get ↗") : (zh ? "購買 ↗" : "Buy ↗")}</a></div></div>
          </div></Tilt></Reveal>))}</div>
        {!list.length && <p className="py-16 text-center text-muted">{zh ? "沒有符合的劇本" : "No scripts"}</p>}
      </div>
    </>
  );
}
