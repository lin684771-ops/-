"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navGroups } from "@/lib/nav";
import { useI18n, Bi } from "@/lib/i18n";
import { Meeple, Die, Hourglass, CardIcon, Flower } from "./art";

const N = 6;
const ring: [number, number][] = [];
for (let c = 0; c < N; c++) ring.push([0, c]);
for (let r = 1; r < N - 1; r++) ring.push([r, N - 1]);
for (let c = N - 1; c >= 0; c--) ring.push([N - 1, c]);
for (let r = N - 2; r >= 1; r--) ring.push([r, 0]);

type Tile = { kind: "start" | "cat" | "hg" | "dice" | "fire" | "card" | "flower"; cat?: number };
const tiles: Tile[] = Array.from({ length: ring.length }, () => ({ kind: "flower" }));
const set = (i: number, t: Tile) => { tiles[i] = t; };
set(0, { kind: "start" }); set(2, { kind: "cat", cat: 0 }); set(5, { kind: "hg" }); set(7, { kind: "cat", cat: 1 });
set(10, { kind: "dice" }); set(12, { kind: "cat", cat: 2 }); set(15, { kind: "fire" }); set(17, { kind: "cat", cat: 3 }); set(19, { kind: "cat", cat: 4 });
[3, 8, 13, 18].forEach((i) => set(i, { kind: "card" }));
const catColor = ["#F28C38", "#3FA7A0", "#6C8CF0", "#E8708A", "#F2C14E"];

const flavor: Record<string, { t: Bi; d: Bi }> = {
  start: { t: { zh: "起點", en: "Start" }, d: { zh: "每一趟旅程都從這裡開始。擲骰吧！", en: "Every journey begins here. Roll!" } },
  hg: { t: { zh: "沙漏休息格", en: "Hourglass rest" }, d: { zh: "沙子慢慢流，喝口茶，休息一回合。", en: "Sand slowly falls. Take a breath." } },
  dice: { t: { zh: "幸運骰格", en: "Lucky die" }, d: { zh: "桌面上有顆巨大的骰子，下次運氣會更好。", en: "A giant die rolls by. Good luck next turn." } },
  fire: { t: { zh: "營火格", en: "Campfire" }, d: { zh: "小人們圍著營火聊天，等你加入。", en: "The meeples chat by the fire." } },
  card: { t: { zh: "抽到一張牌", en: "Card drawn" }, d: { zh: "「今晚適合揪團。」", en: "“Tonight is a good night for a meetup.”" } },
  flower: { t: { zh: "路邊的花", en: "A wayside flower" }, d: { zh: "桌邊長了一朵小花，繼續往前走。", en: "A small flower on the table edge. Keep going." } },
};

function TileView({ t, cur }: { t: Tile; cur: boolean }) {
  const { L } = useI18n();
  const col = t.kind === "cat" ? catColor[t.cat!] : undefined;
  return (
    <div className={`tile grid h-full w-full place-items-center overflow-hidden text-center ${cur ? "cur" : ""}`} style={col ? { borderColor: col, background: `${col}22` } : undefined}>
      {t.kind === "cat" && <div className="leading-tight"><div className="text-[9px] text-muted sm:text-xs">{navGroups[t.cat!].id}</div><div className="display text-[13px] font-bold sm:text-xl" style={{ color: col }}>{L(navGroups[t.cat!].title)}</div></div>}
      {t.kind === "start" && <div className="display text-[13px] font-bold text-gold sm:text-xl">{L({ zh: "起點", en: "GO" })}</div>}
      {t.kind === "hg" && <Hourglass size={22} />}
      {t.kind === "dice" && <Die n={5} size={30} />}
      {t.kind === "fire" && <span className="text-xl sm:text-3xl">🔥</span>}
      {t.kind === "card" && <CardIcon size={26} />}
      {t.kind === "flower" && <Flower size={20} />}
    </div>
  );
}

export default function Board() {
  const { L, lang } = useI18n();
  const [pos, setPos] = useState(0);
  const [dice, setDice] = useState<[number, number]>([3, 4]);
  const [busy, setBusy] = useState(false);
  const [rolling, setRolling] = useState(false);
  const [landed, setLanded] = useState<number | null>(0);
  const [hop, setHop] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>[]>([]);

  const roll = () => {
    if (busy) return;
    setBusy(true); setRolling(true); setLanded(null);
    const iv = setInterval(() => setDice([1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)]), 90);
    setTimeout(() => {
      clearInterval(iv); setRolling(false);
      const a = 1 + Math.floor(Math.random() * 6), b = 1 + Math.floor(Math.random() * 6);
      setDice([a, b]);
      let step = 0; const total = a + b;
      const move = () => {
        step++; setPos((p) => (p + 1) % ring.length); setHop((h) => h + 1);
        if (step < total) timer.current.push(setTimeout(move, 240));
        else timer.current.push(setTimeout(() => { setBusy(false); setPos((p) => { setLanded(p); return p; }); }, 260));
      };
      timer.current.push(setTimeout(move, 350));
    }, 800);
  };

  const [r, c] = ring[pos];
  const tile = tiles[landed ?? pos];
  const group = tile.kind === "cat" ? navGroups[tile.cat!] : null;

  return (
    <div className="mx-auto w-full max-w-[560px]">
      <div className="relative aspect-square w-full">
        <div className="absolute inset-0 grid gap-1 sm:gap-1.5" style={{ gridTemplate: `repeat(${N}, 1fr) / repeat(${N}, 1fr)` }}>
          {ring.map(([rr, cc], i) => <div key={i} style={{ gridRow: rr + 1, gridColumn: cc + 1 }}><TileView t={tiles[i]} cur={landed === i} /></div>)}
          <div className="relative grid place-items-center" style={{ gridArea: `2 / 2 / ${N} / ${N}` }}>
            <div className="flex flex-col items-center gap-2 text-center sm:gap-4">
              <h1 className="display text-[7vw] font-bold leading-tight sm:text-5xl">{L({ zh: "揪人，", en: "Gather," })}<br /><span className="text-gold">{L({ zh: "開桌。", en: "Roll." })}</span></h1>
              <div className="flex gap-2 sm:gap-3">{dice.map((d, i) => <div key={i} className={rolling ? "shake" : ""} style={{ animationDelay: `${i * 70}ms` }}><Die n={d} size={44} className="sm:!h-16 sm:!w-16" /></div>)}</div>
              <button onClick={roll} disabled={busy} className="btn btn-red !px-5 !py-2 text-sm disabled:opacity-60 sm:!px-8 sm:!py-3 sm:text-lg">{busy ? "…" : `🎲 ${lang === "zh" ? "擲骰前進" : "Roll to move"}`}</button>
            </div>
          </div>
        </div>
        <motion.div className="pointer-events-none absolute z-10" style={{ width: `${100 / N}%`, height: `${100 / N}%` }} animate={{ left: `${(c / N) * 100}%`, top: `${(r / N) * 100}%` }} transition={{ type: "spring", stiffness: 260, damping: 22 }}>
          <motion.div key={hop} className="grid h-full w-full place-items-center" animate={{ y: [0, -14, 0] }} transition={{ duration: .24 }}><Meeple size={36} color="#F28C38" className="drop-shadow-lg sm:!h-12 sm:!w-12" /></motion.div>
        </motion.div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={landed ?? "moving"} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="card mt-5 min-h-[120px] p-4 sm:p-5">
          {landed === null ? <p className="text-muted">{lang === "zh" ? "小人正在趕路…" : "The meeple is on the move…"}</p> : group ? (
            <>
              <div className="flex items-baseline gap-3"><span className="text-sm text-gold">{group.id}</span><h2 className="display text-3xl font-bold">{L(group.title)}</h2></div>
              <p className="mb-3 text-sm text-muted">{L(group.blurb)}</p>
              <div className="flex flex-wrap gap-2">{group.items.map((it) => <Link key={it.href} href={it.href} className="btn !px-4 !py-2 text-sm">{L(it.label)} →</Link>)}</div>
            </>
          ) : (
            <><h2 className="display text-2xl font-bold">{L(flavor[tile.kind].t)}</h2><p className="mt-1 text-muted">{L(flavor[tile.kind].d)}</p></>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
