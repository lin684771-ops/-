"use client";
import { useEffect, useState } from "react";
import { saveRoll, fetchRolls, subscribeRolls, Roll } from "@/lib/api";
import { supabaseReady } from "@/lib/supabase/client";
import { motion, AnimatePresence } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { PageHead } from "@/components/ui";
import ToolTabs from "@/components/ToolTabs";

const rot: Record<number, string> = { 1: "rotateX(0) rotateY(0)", 2: "rotateY(-90deg)", 3: "rotateX(-90deg)", 4: "rotateX(90deg)", 5: "rotateY(90deg)", 6: "rotateY(180deg)" };
const sides = [4, 6, 8, 10, 12, 20, 100];

export default function Dice() {
  const { t } = useI18n();
  const [side, setSide] = useState(6);
  const [count, setCount] = useState(2);
  const [vals, setVals] = useState<number[]>([1, 1]);
  const [spin, setSpin] = useState(0);
  const [hist, setHist] = useState<{ s: string; sum: number }[]>([]);

  const [live, setLive] = useState<Roll[] | null>(null);
  useEffect(() => { if (!supabaseReady) return; const load = () => fetchRolls().then(setLive); load(); return subscribeRolls(load); }, []);
  const roll = () => {
    const v = Array.from({ length: count }, () => 1 + Math.floor(Math.random() * side));
    setVals(v); setSpin((x) => x + 1);
    const expr = `${count}d${side}: ${v.join(" + ")}`; const total = v.reduce((a, b) => a + b, 0);
    setHist([{ s: expr, sum: total }, ...hist].slice(0, 8)); saveRoll(expr, total);
  };
  const sum = vals.reduce((a, b) => a + b, 0);

  return (
    <>
      <PageHead title={t("nav.tools")} />
      <ToolTabs />
      <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-[2fr_1fr]">
        <div className="card p-4 sm:p-8">
          <div className="mb-6 flex flex-wrap gap-2">{sides.map((s) => <button key={s} className={`chip ${s === side ? "on" : ""}`} onClick={() => setSide(s)}>d{s}</button>)}
            <span className="ml-auto flex items-center gap-2"><button className="chip" onClick={() => setCount(Math.max(1, count - 1))}>−</button><b>{count}</b><button className="chip" onClick={() => setCount(Math.min(6, count + 1))}>+</button></span></div>
          <div className="flex min-h-[200px] flex-wrap items-center justify-center gap-6 py-6 sm:gap-10">
            {Array.from({ length: count }).map((_, i) => side === 6 ? (
              <div className="scene" key={i}><div className="cube" style={{ transform: `rotateX(${spin * 720}deg) rotateY(${spin * 720}deg) ${rot[vals[i] ?? 1]}` }}>
                {[1, 2, 3, 4, 5, 6].map((n) => <div key={n} className={`face f${n}`}>{n}</div>)}</div></div>
            ) : (
              <motion.div key={`${i}-${spin}`} initial={{ rotate: -360, scale: .3 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: "spring", damping: 10 }}
                className="display grid h-24 w-24 place-items-center bg-cream text-4xl font-bold text-ink" style={{ clipPath: "polygon(50% 0, 100% 38%, 82% 100%, 18% 100%, 0 38%)" }}>{vals[i] ?? "?"}</motion.div>
            ))}
          </div>
          <div className="text-center"><div className="display text-7xl font-bold text-gold">{sum}</div>
            <button onClick={roll} className="btn btn-red mt-4 !px-10 !py-4 text-xl">🎲 {t("roll")}</button></div>
        </div>
        <div className="card p-6"><h3 className="display mb-3 text-2xl font-bold">{t("history")}</h3>
          <AnimatePresence initial={false}>{(live?.length ? live.map((r) => ({ s: `${r.user ? r.user + " · " : ""}${r.expr}`, sum: r.total })) : hist).map((h, i) => (
            <motion.div key={h.s + i + hist.length} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="flex justify-between border-b border-line py-2 text-sm"><span className="text-muted">{h.s}</span><b className="text-gold">{h.sum}</b></motion.div>
          ))}</AnimatePresence></div>
      </div>
    </>
  );
}
