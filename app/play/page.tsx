"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { PageHead } from "@/components/ui";
import { Meeple } from "@/components/art";
import { soups, missions, truths, dares, wordPairs } from "@/lib/play";

const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

function Soup() {
  const [i, setI] = useState(0); const [hint, setHint] = useState(false); const [ans, setAns] = useState(false); const s = soups[i];
  const next = () => { setI((i + 1) % soups.length); setHint(false); setAns(false); };
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-5">
      <div className="card p-6">
        <div className="flex items-center justify-between text-sm text-muted"><span>🐢 {i + 1}/{soups.length}</span><span>{"★".repeat(s.level)}{"☆".repeat(3 - s.level)}</span></div>
        <p className="display mt-3 text-2xl font-bold leading-snug">{s.q}</p>
        <p className="mt-3 text-sm text-muted">由主持人（出題者）只能回答「是／不是／無關」，其他人輪流提問推理。</p>
        <AnimatePresence>{hint && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 rounded-xl bg-gold/20 p-3">💡 {s.hint}</motion.p>}</AnimatePresence>
        <AnimatePresence>{ans && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 rounded-xl bg-line p-3">🍲 {s.a}</motion.p>}</AnimatePresence>
        <div className="mt-5 flex flex-wrap gap-2"><button className="chip" onClick={() => setHint(!hint)}>💡 提示</button><button className="chip" onClick={() => setAns(!ans)}>🍲 {ans ? "隱藏" : "看湯底"}</button><button className="btn btn-gold !py-2" onClick={next}>下一題 →</button></div>
      </div>
      <p className="mt-3 text-center text-xs text-muted">題庫為範例，之後可開放玩家投稿。主持人請先自己看過湯底再出題。</p>
    </div>
  );
}

function Quest() {
  const [teams, setTeams] = useState(3); const [cards, setCards] = useState<{ t: string; k: string; done: boolean }[]>([]);
  const draw = () => { const k = pick(Object.keys(missions)) as keyof typeof missions; setCards([{ t: pick(missions[k]), k, done: false }, ...cards].slice(0, 12)); };
  const label: Record<string, string> = { photo: "📸 拍照", puzzle: "🧩 解謎", fun: "🎉 趣味" };
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-5">
      <div className="card p-5">
        <p className="text-sm text-muted">戶外大地遊戲任務產生器：為每個地點抽一張任務卡，完成後打勾，最後比誰完成最多。</p>
        <div className="mt-3 flex flex-wrap items-center gap-2"><span className="text-sm">隊伍數</span>{[2, 3, 4, 5].map((n) => <button key={n} className={`chip ${teams === n ? "on" : ""}`} onClick={() => setTeams(n)}>{n}</button>)}
          <div className="ml-auto flex -space-x-1">{Array.from({ length: teams }).map((_, i) => <Meeple key={i} size={28} color={["#F2493A", "#3FA7A0", "#6C8CF0", "#F2C14E", "#E8708A"][i]} />)}</div></div>
        <button className="btn btn-gold mt-4 w-full justify-center" onClick={draw}>🎲 抽任務卡</button>
      </div>
      <div className="mt-4 space-y-2">{cards.map((c, i) => (
        <motion.button key={cards.length - i} layout initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} onClick={() => setCards(cards.map((x, j) => (j === i ? { ...x, done: !x.done } : x)))} className={`card flex w-full items-center gap-3 p-4 text-left ${c.done ? "opacity-50" : ""}`}>
          <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-gold">{c.done ? "✓" : ""}</span><span className="flex-1"><b className="text-xs text-gold">{label[c.k]}</b><br /><span className={c.done ? "line-through" : ""}>{c.t}</span></span></motion.button>))}
        {!!cards.length && <p className="text-center text-sm text-muted">完成 {cards.filter((c) => c.done).length}/{cards.length}</p>}</div>
    </div>
  );
}

function Party() {
  const [c, setC] = useState<{ k: string; t: string } | null>(null); const [pair, setPair] = useState<string[] | null>(null); const [n, setN] = useState(5); const [rev, setRev] = useState<number>(-1); const [roles, setRoles] = useState<string[]>([]);
  const deal = () => { const [a, b] = pick(wordPairs); const ui = Math.floor(Math.random() * n); setRoles(Array.from({ length: n }, (_, i) => (i === ui ? b : a))); setPair([a, b]); setRev(-1); };
  return (
    <div className="mx-auto max-w-2xl space-y-5 px-4 sm:px-5">
      <div className="card p-5 text-center"><h3 className="display text-xl font-bold">真心話大冒險</h3>
        <motion.p key={c?.t} initial={{ rotateX: 90, opacity: 0 }} animate={{ rotateX: 0, opacity: 1 }} className="my-4 min-h-[56px] text-xl">{c ? <><b className="text-gold">{c.k}</b>：{c.t}</> : "抽一張吧"}</motion.p>
        <div className="flex justify-center gap-2"><button className="btn" onClick={() => setC({ k: "真心話", t: pick(truths) })}>真心話</button><button className="btn btn-red" onClick={() => setC({ k: "大冒險", t: pick(dares) })}>大冒險</button></div></div>
      <div className="card p-5"><h3 className="display text-center text-xl font-bold">誰是臥底（發詞）</h3>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2"><span className="text-sm">人數</span>{[4, 5, 6, 7, 8].map((x) => <button key={x} className={`chip ${n === x ? "on" : ""}`} onClick={() => { setN(x); setPair(null); }}>{x}</button>)}<button className="btn btn-gold !py-2" onClick={deal}>發詞</button></div>
        {pair && <div className="mt-4 grid grid-cols-4 gap-2">{roles.map((w, i) => <button key={i} onClick={() => setRev(rev === i ? -1 : i)} className="card p-2 text-center"><Meeple size={30} color={["#F2493A", "#3FA7A0", "#6C8CF0", "#F2C14E", "#E8708A", "#9B7BE8", "#F28C38", "#2FA39A"][i]} /><div className="text-xs">P{i + 1}</div><div className="min-h-[20px] font-bold text-gold">{rev === i ? w : "點看詞"}</div></button>)}</div>}
        <p className="mt-3 text-center text-xs text-muted">每人傳手機私下看自己的詞，看完蓋上；其中一人拿到不同的詞（臥底）。</p></div>
    </div>
  );
}

export default function Play() {
  const { lang } = useI18n(); const zh = lang === "zh";
  const tabs = [["soup", "🐢 海龜湯"], ["quest", "🗺 大地遊戲"], ["party", "🎉 派對小遊戲"]] as const;
  const [cur, setCur] = useState<(typeof tabs)[number][0]>("soup");
  return (
    <>
      <PageHead title={zh ? "小遊戲" : "Mini Games"} sub={zh ? "不用桌遊也能玩：海龜湯、大地遊戲、派對遊戲。" : "No board needed: lateral puzzles, outdoor quests, party games."} />
      <div className="mx-auto mb-6 flex max-w-2xl gap-2 overflow-x-auto px-4 sm:px-5">{tabs.map(([id, l]) => <button key={id} onClick={() => setCur(id)} className={`chip whitespace-nowrap ${cur === id ? "on" : ""}`}>{l}</button>)}</div>
      {cur === "soup" ? <Soup /> : cur === "quest" ? <Quest /> : <Party />}
    </>
  );
}
