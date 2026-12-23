"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { Meeple } from "@/components/art";

const cols = ["#F28C38", "#3FA7A0", "#6C8CF0", "#E8708A", "#F2C14E", "#9B7BE8"];
export function RandomTool() {
  const { lang } = useI18n(); const zh = lang === "zh";
  const [n, setN] = useState(4); const [first, setFirst] = useState<number | null>(null); const [coin, setCoin] = useState<string | null>(null); const [k, setK] = useState(0);
  const [deck, setDeck] = useState(() => shuffle()); const [hand, setHand] = useState<string[]>([]);
  function shuffle() { const d: string[] = []; for (const s of ["♠", "♥", "♦", "♣"]) for (const r of ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"]) d.push(r + s); return d.sort(() => Math.random() - .5); }
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-5">
      <div className="card p-5">
        <h3 className="display text-xl font-bold">{zh ? "誰先手？" : "Who goes first?"}</h3>
        <div className="mt-3 flex flex-wrap items-center gap-2"><span className="text-sm text-muted">{zh ? "人數" : "Players"}</span>{[2, 3, 4, 5, 6].map((x) => <button key={x} className={`chip ${n === x ? "on" : ""}`} onClick={() => { setN(x); setFirst(null); }}>{x}</button>)}</div>
        <div className="mt-4 flex flex-wrap items-end justify-center gap-3">{Array.from({ length: n }).map((_, i) => <motion.div key={i + "-" + k} animate={first === i ? { y: -14, scale: 1.2 } : { y: 0, scale: 1 }} className="text-center"><Meeple size={46} color={cols[i]} /><div className="text-xs text-muted">P{i + 1}</div></motion.div>)}</div>
        <div className="mt-4 text-center"><button className="btn btn-gold" onClick={() => { setFirst(Math.floor(Math.random() * n)); setK(k + 1); }}>{first === null ? (zh ? "抽先手" : "Pick") : zh ? `P${first + 1} 先手！再抽` : `P${first + 1} first! Again`}</button></div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="card p-5 text-center"><h3 className="display text-xl font-bold">{zh ? "擲硬幣" : "Coin flip"}</h3>
          <motion.div key={coin ?? "x"} initial={{ rotateY: 720 }} animate={{ rotateY: 0 }} transition={{ duration: .7 }} className="display mx-auto my-4 grid h-24 w-24 place-items-center rounded-full border-4 border-ink bg-gold text-3xl font-bold text-ink">{coin ?? "?"}</motion.div>
          <button className="btn" onClick={() => setCoin(Math.random() < .5 ? (zh ? "正" : "H") : (zh ? "反" : "T"))}>{zh ? "擲" : "Flip"}</button></div>
        <div className="card p-5"><h3 className="display text-center text-xl font-bold">{zh ? "撲克牌抽牌" : "Draw cards"} <span className="text-sm text-muted">({deck.length})</span></h3>
          <div className="my-4 flex min-h-[64px] flex-wrap justify-center gap-1.5"><AnimatePresence>{hand.slice(-8).map((c, i) => <motion.span key={c} initial={{ y: -20, opacity: 0, rotate: -8 }} animate={{ y: 0, opacity: 1, rotate: 0 }} className={`rounded-lg border-2 border-ink bg-cream px-2 py-3 text-base font-bold ${/[♥♦]/.test(c) ? "text-[#D8453A]" : "text-ink"}`}>{c}</motion.span>)}</AnimatePresence></div>
          <div className="flex justify-center gap-2"><button className="btn" disabled={!deck.length} onClick={() => { const [c, ...r] = deck; setHand([...hand, c]); setDeck(r); }}>{zh ? "抽一張" : "Draw"}</button><button className="btn" onClick={() => { setDeck(shuffle()); setHand([]); }}>{zh ? "洗牌" : "Shuffle"}</button></div></div>
      </div>
    </div>
  );
}
