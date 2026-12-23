"use client";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { Hourglass } from "@/components/art";

type Stage = { name: string; sec: number };
const presets: { zh: string; en: string; st: Stage[] }[] = [
  { zh: "單段 1 分", en: "1 min", st: [{ name: "計時", sec: 60 }] },
  { zh: "討論→投票", en: "Talk→Vote", st: [{ name: "討論", sec: 180 }, { name: "投票", sec: 30 }] },
  { zh: "每人 3 回合 ×30 秒", en: "3 turns", st: [{ name: "P1", sec: 30 }, { name: "P2", sec: 30 }, { name: "P3", sec: 30 }] },
];
let ctx: AudioContext | null = null;
function beep(times = 1, freq = 880) {
  try {
    ctx = ctx ?? new (window.AudioContext || (window as any).webkitAudioContext)();
    for (let i = 0; i < times; i++) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = freq; o.connect(g); g.connect(ctx.destination); const t = ctx.currentTime + i * .28; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.4, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .2); o.start(t); o.stop(t + .22); }
    navigator.vibrate?.(times > 1 ? [200, 80, 200] : 200);
  } catch {}
}
const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

export function TimerTool() {
  const { lang } = useI18n(); const zh = lang === "zh";
  const [stages, setStages] = useState<Stage[]>(presets[0].st);
  const [idx, setIdx] = useState(0); const [left, setLeft] = useState(stages[0].sec); const [run, setRun] = useState(false); const [done, setDone] = useState(false);
  const ref = useRef({ idx, stages }); ref.current = { idx, stages };
  const load = (st: Stage[]) => { setStages(st); setIdx(0); setLeft(st[0].sec); setRun(false); setDone(false); };
  useEffect(() => {
    if (!run) return;
    const i = setInterval(() => setLeft((l) => {
      if (l > 1) { if (l <= 4) beep(1, 660); return l - 1; }
      const { idx: ci, stages: st } = ref.current;
      if (ci + 1 < st.length) { beep(2); setIdx(ci + 1); return st[ci + 1].sec; }
      beep(3, 1040); setRun(false); setDone(true); return 0;
    }), 1000);
    return () => clearInterval(i);
  }, [run]);
  const edit = (i: number, k: keyof Stage, v: string) => { const st = stages.map((s, j) => (j === i ? { ...s, [k]: k === "sec" ? Math.max(5, +v || 5) : v } : s)); setStages(st); if (i === idx && k === "sec") setLeft(st[i].sec); };
  const cur = stages[idx];
  return (
    <div className="mx-auto max-w-xl px-4 sm:px-5">
      <div className="card p-6 text-center">
        <div className="mx-auto w-fit"><Hourglass size={64} /></div>
        <div className="mt-1 text-sm text-muted">{done ? (zh ? "時間到！" : "Time's up!") : `${idx + 1}/${stages.length} · ${cur.name}`}</div>
        <div className={`display text-7xl font-bold ${done ? "text-[#E8564A]" : left <= 10 ? "text-gold" : ""}`}>{fmt(left)}</div>
        <div className="mx-auto mt-3 h-2 overflow-hidden rounded-full bg-line"><div className="h-full bg-gold transition-all" style={{ width: `${(left / cur.sec) * 100}%` }} /></div>
        <div className="mt-5 flex justify-center gap-3">
          <button className="btn btn-gold" onClick={() => { beep(0); if (done) load(stages); setRun(!run); }}>{run ? (zh ? "暫停" : "Pause") : (zh ? "開始" : "Start")}</button>
          <button className="btn" onClick={() => load(stages)}>{zh ? "重置" : "Reset"}</button>
          <button className="btn" onClick={() => beep(2)}>🔔</button>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">{presets.map((p) => <button key={p.zh} className="chip" onClick={() => load(p.st.map((x) => ({ ...x })))}>{zh ? p.zh : p.en}</button>)}</div>
      <div className="mt-4 space-y-2">
        {stages.map((s, i) => (
          <div key={i} className={`card flex items-center gap-2 p-2 ${i === idx ? "!border-gold" : ""}`}>
            <span className="display w-6 text-center text-gold">{i + 1}</span>
            <input value={s.name} onChange={(e) => edit(i, "name", e.target.value)} className="min-w-0 flex-1 bg-transparent px-2 py-1 outline-none" />
            <input type="number" value={s.sec} onChange={(e) => edit(i, "sec", e.target.value)} className="w-16 rounded-lg border border-line bg-transparent px-2 py-1 text-center outline-none" /><span className="text-xs text-muted">{zh ? "秒" : "s"}</span>
            <button className="px-2 text-muted" onClick={() => stages.length > 1 && load(stages.filter((_, j) => j !== i))}>✕</button>
          </div>
        ))}
        <button className="chip" onClick={() => load([...stages, { name: `${zh ? "階段" : "Stage"} ${stages.length + 1}`, sec: 60 }])}>＋ {zh ? "新增一段" : "Add stage"}</button>
      </div>
    </div>
  );
}
