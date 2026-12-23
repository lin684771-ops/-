"use client";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { Hourglass } from "@/components/art";

export function TimerTool() {
  const { lang } = useI18n();
  const [total, setTotal] = useState(60); const [left, setLeft] = useState(60); const [run, setRun] = useState(false);
  useEffect(() => { if (!run) return; const i = setInterval(() => setLeft((l) => { if (l <= 1) { setRun(false); try { navigator.vibrate?.([300, 100, 300]); } catch {} return 0; } return l - 1; }), 1000); return () => clearInterval(i); }, [run]);
  const set = (s: number) => { setTotal(s); setLeft(s); setRun(false); };
  const mm = String(Math.floor(left / 60)).padStart(2, "0"), ss = String(left % 60).padStart(2, "0");
  return (
    <div className="mx-auto max-w-md px-4 text-center sm:px-5">
      <div className="card p-6">
        <div className="mx-auto w-fit" style={{ transform: `rotate(${run ? 0 : 0}deg)` }}><Hourglass size={72} /></div>
        <div className={`display mt-2 text-7xl font-bold ${left === 0 ? "text-[#E8564A]" : left <= 10 ? "text-gold" : ""}`}>{mm}:{ss}</div>
        <div className="mx-auto mt-3 h-2 overflow-hidden rounded-full bg-line"><div className="h-full bg-gold transition-all" style={{ width: `${total ? (left / total) * 100 : 0}%` }} /></div>
        <div className="mt-4 flex flex-wrap justify-center gap-2">{[30, 60, 120, 300].map((s) => <button key={s} className={`chip ${total === s ? "on" : ""}`} onClick={() => set(s)}>{s >= 60 ? s / 60 + (lang === "zh" ? " 分" : " min") : s + (lang === "zh" ? " 秒" : " s")}</button>)}</div>
        <div className="mt-5 flex justify-center gap-3"><button className="btn btn-gold" onClick={() => (left === 0 ? (setLeft(total), setRun(true)) : setRun(!run))}>{run ? (lang === "zh" ? "暫停" : "Pause") : (lang === "zh" ? "開始" : "Start")}</button><button className="btn" onClick={() => set(total)}>{lang === "zh" ? "重置" : "Reset"}</button></div>
      </div>
    </div>
  );
}
