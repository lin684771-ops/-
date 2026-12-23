"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";

const init = [{ n: "金幣", e: "🪙", c: 0 }, { n: "木材", e: "🪵", c: 0 }, { n: "生命", e: "❤️", c: 10 }];
export function TokenTool() {
  const { lang } = useI18n();
  const [ts, setTs] = useState(init);
  const [name, setName] = useState("");
  const up = (i: number, d: number) => setTs(ts.map((t, k) => (k === i ? { ...t, c: Math.max(0, t.c + d) } : t)));
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-5">
      <div className="grid gap-3 sm:grid-cols-2">
        {ts.map((t, i) => (
          <div key={i} className="card p-4">
            <div className="flex items-center justify-between"><b className="text-lg">{t.e} {t.n}</b><button className="text-xs text-muted" onClick={() => setTs(ts.filter((_, k) => k !== i))}>✕</button></div>
            <div className="mt-2 flex items-center justify-between gap-2">
              <button className="chip" onClick={() => up(i, -1)}>−</button>
              <motion.span key={t.c} initial={{ scale: 1.4 }} animate={{ scale: 1 }} className="display text-5xl font-bold">{t.c}</motion.span>
              <button className="chip" onClick={() => up(i, 1)}>+</button>
            </div>
            <div className="mt-2 flex flex-wrap gap-1">{Array.from({ length: Math.min(t.c, 24) }).map((_, k) => <span key={k} className="text-lg">{t.e}</span>)}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder={lang === "zh" ? "新增籌碼，例如：分數、糧食" : "Add token, e.g. Food"} className="card min-w-0 flex-1 bg-transparent px-5 py-3 outline-none" />
        <button className="btn btn-gold" onClick={() => { if (name.trim()) { setTs([...ts, { n: name, e: ["🟡", "🔷", "🟢", "🟣", "⭐"][ts.length % 5], c: 0 }]); setName(""); } }}>＋</button>
      </div>
    </div>
  );
}
