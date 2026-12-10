"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { PageHead } from "@/components/ui";
import ToolTabs from "@/components/ToolTabs";

const colors = ["#6C8CF0", "#F2C14E", "#5B8DEF", "#2FA39A", "#E56B9B", "#9B7BE8"];
export default function Score() {
  const { t } = useI18n();
  const [ps, setPs] = useState([{ n: "阿凱", s: 12 }, { n: "Momo", s: 8 }, { n: "小熊", s: 5 }]);
  const [name, setName] = useState("");
  const add = (i: number, d: number) => setPs(ps.map((p, k) => k === i ? { ...p, s: p.s + d } : p));
  const rank = [...ps].map((p, i) => ({ ...p, i })).sort((a, b) => b.s - a.s);
  const max = Math.max(1, ...ps.map((p) => p.s));
  return (
    <>
      <PageHead title={t("nav.tools")} />
      <ToolTabs />
      <div className="mx-auto max-w-4xl space-y-3 px-5">
        {rank.map((p, pos) => (
          <motion.div layout key={p.i} transition={{ type: "spring", stiffness: 300, damping: 30 }} className="card relative overflow-hidden p-3 sm:p-5">
            <motion.div className="absolute inset-y-0 left-0 opacity-25" style={{ background: colors[p.i % 6] }} animate={{ width: `${(p.s / max) * 100}%` }} />
            <div className="relative flex flex-wrap items-center gap-2 sm:gap-4">
              <span className="display w-10 text-4xl font-bold text-gold">{pos + 1}</span>
              <b className="flex-1 text-xl">{p.n}</b>
              <button className="chip" onClick={() => add(p.i, -1)}>−</button>
              <motion.span key={p.s} initial={{ y: -14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="display w-16 text-center text-4xl font-bold">{p.s}</motion.span>
              <button className="chip" onClick={() => add(p.i, 1)}>+</button><button className="chip" onClick={() => add(p.i, 5)}>+5</button>
            </div>
          </motion.div>
        ))}
        <div className="flex gap-2 pt-2">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder={t("addPlayer")} className="card flex-1 bg-transparent px-5 py-3 outline-none" />
          <button className="btn btn-gold" onClick={() => { if (name.trim()) { setPs([...ps, { n: name, s: 0 }]); setName(""); } }}>＋</button>
          <button className="btn" onClick={() => setPs(ps.map((p) => ({ ...p, s: 0 })))}>{t("reset")}</button>
        </div>
      </div>
    </>
  );
}
