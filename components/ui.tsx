"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import { ReactNode, useRef } from "react";
import { Game } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { Meeple } from "./art";

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: .7, delay, ease: [.2, .8, .2, 1] }}>{children}</motion.div>;
}

export function PageHead({ title, sub, note }: { title: string; sub?: string; note?: ReactNode }) {
  return (
    <div className="relative mx-auto max-w-7xl px-4 pb-6 pt-4 sm:px-5 sm:pb-10 sm:pt-8">
      <div className="pointer-events-none absolute right-4 top-24 hidden opacity-90 md:block"><motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity }}><Meeple size={72} color="#F28C38" /></motion.div></div>
      <motion.h1 initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .8, ease: [.2, .8, .2, 1] }} className="display text-5xl font-bold sm:text-6xl md:text-8xl">{title}</motion.h1>
      <div className="mt-4 flex flex-wrap items-center gap-3">{sub && <p className="max-w-2xl text-muted">{sub}</p>}{note}</div>
    </div>
  );
}

export function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-.5, .5], [10, -10]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(x, [-.5, .5], [-10, 10]), { stiffness: 200, damping: 20 });
  return (
    <motion.div ref={ref} style={{ rotateX: rx, rotateY: ry, transformPerspective: 800 }} className={className}
      onMouseMove={(e) => { const r = ref.current!.getBoundingClientRect(); x.set((e.clientX - r.left) / r.width - .5); y.set((e.clientY - r.top) / r.height - .5); }}
      onMouseLeave={() => { x.set(0); y.set(0); }}>{children}</motion.div>
  );
}

export function GameCard({ g }: { g: Game }) {
  const { L, t } = useI18n();
  return (
    <Tilt>
      <Link href={`/games/${g.id}`} className="card glow-border group block overflow-hidden">
        <div className="relative grid h-36 place-items-center text-6xl sm:h-44 sm:text-7xl transition-transform duration-500 group-hover:scale-105" style={{ background: `linear-gradient(135deg, ${g.color}, #0B1426)` }}>
          <span className="transition-transform duration-500 group-hover:rotate-12 group-hover:scale-125">{g.emoji}</span>
          <span className="absolute right-3 top-3 rounded-full bg-ink/70 px-3 py-1 text-sm text-gold">★ {g.rating}</span>
        </div>
        <div className="p-4 sm:p-5">
          <h3 className="display text-xl sm:text-2xl font-bold">{L(g.name)}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-muted">{L(g.desc)}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">{g.tags.map((x) => <span key={x} className="chip">{x}</span>)}</div>
          <div className="mt-3 text-xs text-muted">👥 {g.players} · ⏱ {g.time}{t("min")}</div>
        </div>
      </Link>
    </Tilt>
  );
}

export function Radar({ stats, labels }: { stats: number[]; labels: string[] }) {
  const n = stats.length, c = 110, r = 80;
  const pt = (i: number, v: number) => { const a = (Math.PI * 2 * i) / n - Math.PI / 2; return [c + Math.cos(a) * r * (v / 5), c + Math.sin(a) * r * (v / 5)]; };
  const poly = stats.map((v, i) => pt(i, v).join(",")).join(" ");
  return (
    <svg viewBox="0 0 220 220" className="w-full max-w-xs">
      {[1, 2, 3, 4, 5].map((l) => <polygon key={l} points={stats.map((_, i) => pt(i, l).join(",")).join(" ")} fill="none" stroke="currentColor" strokeOpacity=".15" />)}
      {stats.map((_, i) => <line key={i} x1={c} y1={c} x2={pt(i, 5)[0]} y2={pt(i, 5)[1]} stroke="currentColor" strokeOpacity=".15" />)}
      <motion.polygon points={poly} fill="#F2C14E" fillOpacity=".35" stroke="#F2C14E" strokeWidth="2" initial={{ scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: .9, ease: [.2, .8, .2, 1] }} style={{ transformOrigin: "110px 110px" }} />
      {labels.map((l, i) => { const [x, y] = pt(i, 6.3); return <text key={l} x={x} y={y} fontSize="10" textAnchor="middle" dominantBaseline="middle" fill="currentColor">{l}</text>; })}
    </svg>
  );
}

export function DataNote({ live, loading }: { live: boolean; loading?: boolean }) {
  const { lang } = useI18n();
  if (loading) return <span className="chip !cursor-default">{lang === "zh" ? "載入中…" : "Loading…"}</span>;
  if (live) return null;
  return <span className="chip !cursor-default border-dashed" title="Supabase">{lang === "zh" ? "範例資料" : "Sample data"}</span>;
}

export function Empty({ text }: { text?: string }) {
  const { lang } = useI18n();
  return <div className="py-14 text-center text-muted"><div className="mb-2 flex justify-center"><Meeple size={44} face color="rgba(143,166,201,.5)" /></div>{text ?? (lang === "zh" ? "這裡還沒有內容，小人正在找。" : "Nothing here yet. The meeple is looking.")}</div>;
}

export function Skeleton({ n = 3 }: { n?: number }) {
  return <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: n }).map((_, i) => <div key={i} className="card h-64 animate-pulse" />)}</div>;
}
