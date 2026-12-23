"use client";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { navGroups } from "@/lib/nav";
import { useI18n } from "@/lib/i18n";
import { Meeple, Flower, Hourglass } from "./art";

const colors = ["#F28C38", "#3FA7A0", "#6C8CF0", "#E8708A", "#F2C14E"];

export default function MapMenu({ path, onNavigate }: { path: string; onNavigate: () => void }) {
  const { L, lang } = useI18n();
  const box = useRef<HTMLDivElement>(null);
  const refs = useRef<(HTMLElement | null)[]>([]);
  const [d, setD] = useState(""); const [size, setSize] = useState({ w: 0, h: 0 }); const [pts, setPts] = useState<{ x: number; y: number }[]>([]);
  const current = navGroups.find((g) => g.items.some((i) => path.startsWith(i.href)));

  useLayoutEffect(() => {
    const calc = () => {
      const c = box.current; if (!c) return;
      const nodes = refs.current.filter(Boolean) as HTMLElement[]; if (!nodes.length) return;
      const top = nodes.map((n) => ({ x: n.offsetLeft + n.offsetWidth / 2, t: n.offsetTop, b: n.offsetTop + n.offsetHeight }));
      let p = `M ${top[0].x} 8 C ${top[0].x} ${top[0].t * .5}, ${top[0].x} ${top[0].t - 20}, ${top[0].x} ${top[0].t}`;
      const marks = [{ x: top[0].x, y: top[0].t }];
      top.forEach((cur, i) => {
        const next = top[i + 1]; if (!next) return;
        const my = (cur.b + next.t) / 2;
        p += ` L ${cur.x} ${cur.b} C ${cur.x} ${my + 24}, ${next.x} ${my - 24}, ${next.x} ${next.t}`;
        marks.push({ x: next.x, y: next.t });
      });
      const last = top[top.length - 1];
      p += ` L ${last.x} ${last.b} C ${last.x} ${last.b + 30}, ${last.x + 30} ${last.b + 40}, ${last.x + 50} ${last.b + 60}`;
      setD(p); setPts(marks); setSize({ w: c.offsetWidth, h: c.offsetHeight });
    };
    calc(); const ro = new ResizeObserver(calc); if (box.current) ro.observe(box.current); window.addEventListener("resize", calc);
    return () => { ro.disconnect(); window.removeEventListener("resize", calc); };
  }, []);

  return (
    <div className="mx-auto max-w-3xl px-4 pb-28 sm:px-5">
      <p className="mb-8 text-center text-sm text-muted">{lang === "zh" ? "桌遊世界地圖・跟著虛線，挑一座島出發" : "Tabletop world map · follow the trail"}</p>
      <div ref={box} className="relative flex flex-col gap-14 pt-6">
        {/* 虛線路徑在卡片後方 */}
        <svg className="pointer-events-none absolute left-0 top-0 z-0" width={size.w} height={size.h + 80} viewBox={`0 0 ${size.w || 1} ${(size.h || 1) + 80}`} aria-hidden>
          {d && <>
            <motion.path d={d} fill="none" stroke="#F2C14E" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 12" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .8 }} className="trail" />
            <circle cx={pts[0]?.x} cy="8" r="7" fill="#F2C14E" /><text x={(pts[0]?.x ?? 0) + 14} y="12" fill="#F2C14E" fontSize="12" fontWeight="700">{lang === "zh" ? "起點" : "START"}</text>
          </>}
        </svg>
        

        {navGroups.map((g, gi) => {
          const here = g.id === current?.id; const col = colors[gi];
          return (
            <motion.section key={g.id} ref={(el) => { refs.current[gi] = el as HTMLElement | null; }} initial={{ opacity: 0, y: 40, scale: .92 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: .2 + gi * .12, type: "spring", stiffness: 170, damping: 18 }}
              className={`card relative z-10 w-[88%] p-4 sm:w-[76%] sm:p-5 ${gi % 2 ? "ml-auto" : ""} ${here ? "ring-2 ring-gold" : ""}`} style={{ borderColor: col, background: `linear-gradient(${col}2e, ${col}2e), var(--card)` }}>
              <span className="display absolute -top-4 left-4 grid h-8 w-8 place-items-center rounded-full border-2 text-sm font-bold text-ink" style={{ background: col, borderColor: "#1B1230" }}>{g.id}</span>
              {here && <div className="absolute -top-8 right-4"><motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}><Meeple size={44} color="#F28C38" /></motion.div><span className="absolute -left-12 top-3 chip on !px-2 !py-0 !text-[10px]">{lang === "zh" ? "你在這" : "You"}</span></div>}
              <h2 className="display mt-1 text-3xl font-bold sm:text-4xl">{L(g.title)}</h2>
              <p className="mb-3 mt-0.5 text-sm text-muted">{L(g.blurb)}</p>
              <div className="flex flex-wrap gap-2">{g.items.map((it) => (
                <Link key={it.href} href={it.href} onClick={onNavigate} className={`chip !px-3 !py-1.5 !text-sm ${path.startsWith(it.href) ? "on" : ""}`}>{L(it.label)}</Link>
              ))}</div>
            </motion.section>
          );
        })}
        <div className="relative z-10 flex items-center justify-center gap-3 pt-4 text-sm text-muted"><Flower size={22} /><Hourglass size={18} /><span>{lang === "zh" ? "旅程繼續…" : "The journey goes on…"}</span><Flower size={22} color="#F6E9D2" /></div>
      </div>
    </div>
  );
}
