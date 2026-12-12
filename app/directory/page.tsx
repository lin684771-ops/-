"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { listings as mock } from "@/lib/data";
import { useLive, fetchListings } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import { PageHead, DataNote } from "@/components/ui";

const kinds: [string, string, string][] = [["all", "全部", "All"], ["murder", "劇本殺", "Murder Mystery"], ["trpg", "TRPG", "TRPG"], ["host", "主持人", "Hosts"], ["designer", "設計師", "Designers"], ["studio", "工作室", "Studios"]];
export default function Directory() {
  const { L, lang } = useI18n();
  const { data, live, loading } = useLive<any[]>(fetchListings, mock);
  const [kind, setKind] = useState("all"); const [q, setQ] = useState("");
  const list = data.filter((x) => (kind === "all" || x.kind === kind) && (L(x.name) + L(x.bio) + x.tags.join("") + x.city).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHead title={lang === "zh" ? "人與作品搜尋" : "Find People & Works"} sub={lang === "zh" ? "劇本殺、TRPG、主持人、設計師、工作室" : "Murder mysteries, TRPG, hosts, designers, studios"} note={<DataNote live={live} loading={loading} />} />
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={lang === "zh" ? "搜尋名稱、標籤、城市…" : "Search name, tag, city…"} className="card mb-4 w-full bg-transparent px-5 py-3 outline-none focus:border-gold" />
        <div className="mb-6 flex gap-2 overflow-x-auto pb-1">{kinds.map(([k, zh, en]) => <button key={k} className={`chip whitespace-nowrap ${kind === k ? "on" : ""}`} onClick={() => setKind(k)}>{lang === "zh" ? zh : en}</button>)}</div>
        <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>{list.map((x) => (
            <motion.div layout key={x.id + x.kind} initial={{ opacity: 0, scale: .95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="card glow-border flex gap-4 p-4">
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl text-3xl" style={{ background: `linear-gradient(135deg, ${x.color}, #0B1426)` }}>{x.emoji}</div>
              <div className="min-w-0"><div className="flex items-center gap-2"><h3 className="display truncate text-lg font-bold">{L(x.name)}</h3><span className="chip !px-2 !py-0 text-[11px]">{kinds.find((k) => k[0] === x.kind)?.[lang === "zh" ? 1 : 2]}</span></div>
                <p className="mt-1 text-sm text-muted">{L(x.bio)}</p>
                <div className="mt-2 flex flex-wrap gap-1"><span className="chip">📍 {x.city}</span>{x.tags.map((t: string) => <span key={t} className="chip">{t}</span>)}</div></div>
            </motion.div>))}</AnimatePresence>
        </motion.div>
        {!list.length && <p className="py-10 text-center text-muted">—</p>}
      </div>
    </>
  );
}
