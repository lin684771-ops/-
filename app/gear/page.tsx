"use client";
import { useState } from "react";
import { gear } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { useApproved } from "@/lib/api";
import { PageHead, AddButton, Reveal, Tilt, MarkButtons } from "@/components/ui";
import SectionTabs from "@/components/SectionTabs";

export default function Gear() {
  const { L, lang, tx } = useI18n(); const zh = lang === "zh";
  const [k, setK] = useState(""); const [q, setQ] = useState("");
  const extra = useApproved("gear").map((x) => ({ id: "s" + x.id, name: { zh: x.title, en: x.title }, kind: String(x.data.kind ?? "3D 列印"), game: String(x.data.game ?? ""), price: +x.data.price || 0, vendor: String(x.data.vendor ?? ""), url: String(x.data.url ?? "#"), emoji: "🧩", color: "#3FA7A0" }));
  const allGear = [...extra, ...gear];
  const kinds = [...new Set(allGear.map((g) => g.kind))];
  const list = allGear.filter((g) => (!k || g.kind === k) && L(g.name).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHead title={zh ? "桌遊配件" : "Gear & Accessories"} sub={zh ? "3D 列印擴充、牌套、收納、桌墊……附購買連結（外部網站）。" : "3D-printed add-ons, sleeves, organizers — with buy links."} />
      <SectionTabs set="lib" />
      <AddButton href="/create?type=gear" />
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <div className="card mb-4 flex items-center gap-2 px-4 py-2.5"><span>🔍</span><input value={q} onChange={(e) => setQ(e.target.value)} placeholder={zh ? "搜尋配件…" : "Search gear…"} className="flex-1 bg-transparent outline-none" /></div>
        <div className="mb-6 flex flex-wrap gap-2"><button className={`chip ${!k ? "on" : ""}`} onClick={() => setK("")}>{zh ? "全部" : "All"}</button>{kinds.map((x) => <button key={x} className={`chip ${k === x ? "on" : ""}`} onClick={() => setK(k === x ? "" : x)}>{tx(x)}</button>)}</div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((g, i) => (
          <Reveal key={g.id} delay={i * .05}><Tilt><div className="card overflow-hidden">
            <div className="grid h-32 place-items-center text-6xl" style={{ background: `linear-gradient(135deg, ${g.color}, #0B1426)` }}>{g.emoji}</div>
            <div className="p-4"><span className="text-xs text-gold">{tx(g.kind)}</span><h3 className="display text-lg font-bold leading-snug">{L(g.name)}</h3><p className="text-sm text-muted">{g.vendor}</p>
              <div className="mt-3 flex items-center justify-between"><span className="display text-2xl font-bold">NT$ {g.price}</span><a href={g.url} target="_blank" rel="noopener noreferrer" className="btn btn-gold !px-4 !py-2 text-sm">{zh ? "前往購買 ↗" : "Buy ↗"}</a></div>
              <div className="mt-2"><MarkButtons kind="game" id={"gear-" + g.id} /></div></div>
          </div></Tilt></Reveal>))}</div>
        <p className="mt-8 text-center text-xs text-muted">{zh ? "商品與價格為範例；點擊會前往外部賣場，本站不經手交易。" : "Sample items. Links go to external shops."}</p>
      </div>
    </>
  );
}
