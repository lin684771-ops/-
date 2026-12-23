"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { comments as seed } from "@/lib/data";
import { useEffect } from "react";
import { useGames, fetchComments, postComment, toggleLike, rateGame, Cmt } from "@/lib/api";
import { supabaseReady } from "@/lib/supabase/client";
import { useI18n } from "@/lib/i18n";
import { Radar, Reveal } from "@/components/ui";
import { Meeple } from "@/components/art";
import { MarkButtons } from "@/components/ui";
import { useMarks } from "@/lib/marks";

import type { Game } from "@/lib/data";

export default function GameDetail({ id, initial, live: initialLive }: { id: string; initial: Game[]; live: boolean }) {
  const { t, L, lang } = useI18n();
  const { games } = useGames(initialLive ? initial : undefined);
  const g = games.find((x) => x.id === id) ?? games[0];
  const [list, setList] = useState<Cmt[]>(seed.map((c) => ({ id: c.id, user: c.user, text: c.text.zh, likes: c.likes, liked: false, time: c.time })));
  const [liveC, setLiveC] = useState(false);
  const reload = () => fetchComments(id).then((d) => { if (d) { setList(d); setLiveC(true); } });
  useEffect(() => { reload(); }, [id]);
  const [txt, setTxt] = useState("");
  const [my, setMy] = useState(0);
  const { bump } = useMarks();
  useEffect(() => { bump("game", id); }, [id]);
  const sorted = [...list].sort((a, b) => b.likes - a.likes);
  const labels = lang === "zh" ? ["難度", "策略", "運氣", "互動", "重玩性"] : ["Difficulty", "Strategy", "Luck", "Interaction", "Replay"];
  const vals = Object.values(g.stats);
  const like = (i: number) => { if (liveC) { const c = list.find((x) => x.id === i)!; toggleLike(i, c.liked).then(reload); return; } setList(list.map((c) => c.id === i ? { ...c, likes: c.likes + (c.liked ? -1 : 1), liked: !c.liked } : c)); };
  const post = async () => { if (!txt.trim()) return; if (liveC) { if (await postComment(id, txt)) { setTxt(""); reload(); } return; } setList([{ id: Date.now(), user: "我", text: txt, likes: 0, time: "now", liked: false }, ...list]); setTxt(""); };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-5">
      <div className="grid items-center gap-8 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, scale: .9, rotate: -4 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} className="grid aspect-[16/10] place-items-center rounded-[2rem] md:aspect-square text-[7rem] sm:text-[10rem]" style={{ background: `linear-gradient(135deg, ${g.color}, #0B1426)` }}>{g.emoji}</motion.div>
        <div>
          <div className="flex flex-wrap gap-2">{g.tags.map((x) => <span key={x} className="chip">#{x}</span>)}</div>
          <h1 className="display mt-3 text-4xl font-bold sm:text-6xl md:text-8xl">{L(g.name)}</h1>
          <p className="mt-4 text-lg text-muted">{L(g.desc)}</p>
          <div className="mt-4 text-sm">👥 {g.players} · ⏱ {g.time}{t("min")} · <span className="text-gold">★ {g.rating}</span> ({g.votes})</div>
          <div className="mt-4"><MarkButtons kind="game" id={g.id} size="lg" /></div>
          <div className="mt-6 flex flex-wrap gap-3"><a href={g.buy} className="btn btn-red">🛒 {t("buy")}</a><a href={g.video} className="btn">▶ {t("video")}</a></div>
        </div>
      </div>

      <Reveal className="mt-20 grid gap-8 md:grid-cols-2">
        <div className="card flex justify-center p-5 sm:p-8"><Radar stats={vals} labels={labels} /></div>
        <div className="card p-5 sm:p-8">
          <h2 className="display mb-4 text-3xl font-bold">{t("rate")}</h2>
          <div className="flex gap-2 text-4xl">{[1, 2, 3, 4, 5].map((s) => <motion.button key={s} whileHover={{ scale: 1.3, rotate: 15 }} whileTap={{ scale: .8 }} onClick={() => { setMy(s); if (supabaseReady) rateGame(g.id, s); }} aria-label={`rate ${s}`}><Meeple size={40} face={s <= my} color={s <= my ? "#F2C14E" : "rgba(143,166,201,.3)"} /></motion.button>)}</div>
          <div className="mt-6 space-y-3">{labels.map((l, i) => (
            <div key={l}><div className="mb-1 flex justify-between text-sm"><span>{l}</span><span>{vals[i]}/5</span></div>
              <div className="h-2 overflow-hidden rounded-full bg-line"><motion.div className="h-full bg-gold" initial={{ width: 0 }} whileInView={{ width: `${vals[i] * 20}%` }} viewport={{ once: true }} transition={{ duration: 1 }} /></div></div>
          ))}</div>
        </div>
      </Reveal>

      <section className="mt-20 max-w-3xl">
        <h2 className="display mb-6 text-4xl font-bold">{t("comments")}</h2>
        <div className="mb-6 flex gap-2">
          <input value={txt} onChange={(e) => setTxt(e.target.value)} onKeyDown={(e) => e.key === "Enter" && post()} placeholder={t("placeholder")} className="card flex-1 bg-transparent px-5 py-3 outline-none focus:border-gold" />
          <button onClick={post} className="btn btn-gold">{t("send")}</button>
        </div>
        {!sorted.length && <p className="py-8 text-center text-muted">{lang === "zh" ? "成為第一個留言吧" : "Be the first to comment"}</p>}
        <div className="space-y-3">
          {sorted.map((c, i) => (
            <motion.div layout transition={{ type: "spring", stiffness: 300, damping: 30 }} key={c.id} className={`card p-5 ${i === 0 && c.likes > 0 ? "!border-gold" : ""}`}>
              <div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-full bg-dice font-bold text-white">{c.user[0]}</span><b>{c.user}</b><span className="text-sm text-muted">{c.time}</span>
                {i === 0 && c.likes > 0 && <span className="chip on ml-auto">📌 {t("topPinned")}</span>}</div>
              <p className="mt-2">{c.text}</p>
              <motion.button whileTap={{ scale: 1.4 }} onClick={() => like(c.id)} className={`mt-2 text-sm ${c.liked ? "text-dice" : "text-muted"}`}>{c.liked ? "❤️" : "🤍"} {c.likes}</motion.button>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
