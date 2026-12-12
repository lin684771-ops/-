"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { posts as mock, boards } from "@/lib/data";
import { useLive, fetchThreads, createPost, fetchReplies, postReply, likePost, Thread } from "@/lib/api";
import { supabaseReady } from "@/lib/supabase/client";
import { useI18n } from "@/lib/i18n";
import { PageHead, Reveal, DataNote } from "@/components/ui";

const fallback: Thread[] = mock.map((p) => ({ id: p.id, board: p.board, title: p.title.zh, user: p.user, replies: p.replies, likes: p.likes }));

function Replies({ id, live }: { id: number; live: boolean }) {
  const { data, reload } = useLive<{ id: number; user: string; text: string }[]>(() => (live ? fetchReplies(id) : Promise.resolve(null)), []);
  const [txt, setTxt] = useState(""); const [local, setLocal] = useState<{ id: number; user: string; text: string }[]>([]);
  const send = async () => { if (!txt.trim()) return; if (live) { if (await postReply(id, txt)) { setTxt(""); reload(); } } else { setLocal([...local, { id: Date.now(), user: "我", text: txt }]); setTxt(""); } };
  return (
    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
      <div className="space-y-2 border-t border-line px-4 pb-4 pt-3 sm:px-5">
        {[...data, ...local].map((r) => <div key={r.id} className="rounded-xl bg-line/40 px-4 py-2 text-sm"><b className="mr-2">{r.user}</b>{r.text}</div>)}
        <div className="flex gap-2"><input value={txt} onChange={(e) => setTxt(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="回覆… / Reply…" className="flex-1 rounded-full border border-line bg-transparent px-4 py-2 text-sm outline-none focus:border-gold" /><button onClick={send} className="btn btn-gold !px-4 !py-2 text-sm">↵</button></div>
      </div>
    </motion.div>
  );
}

export default function Forum() {
  const { t, lang } = useI18n();
  const { data: threads, live, loading, reload } = useLive<Thread[]>(fetchThreads, fallback);
  const [board, setBoard] = useState("全部"); const [open, setOpen] = useState<number | null>(null);
  const [txt, setTxt] = useState(""); const [pick, setPick] = useState("新手討論");
  const [likedLocal, setLiked] = useState<number[]>([]);
  const list = threads.filter((p) => board === "全部" || p.board === board);
  const send = async () => { if (!txt.trim()) return; if (supabaseReady && live) { if (await createPost(pick, txt)) { setTxt(""); reload(); } } else if (supabaseReady) { if (await createPost(pick, txt)) { setTxt(""); reload(); } } };
  const like = (p: Thread) => { if (live) likePost(p.id).then(reload); else setLiked(likedLocal.includes(p.id) ? likedLocal.filter((x) => x !== p.id) : [...likedLocal, p.id]); };
  return (
    <>
      <PageHead title={lang === "zh" ? "討論社區" : "Community"} sub={lang === "zh" ? "新手提問、規則討論、自製作品、二手交易" : "Questions, rules, homebrew and trading"} note={<DataNote live={live} loading={loading} />} />
      <div className="mx-auto max-w-4xl space-y-3 px-4 sm:px-5">
        <div className="flex gap-2 overflow-x-auto pb-1">{boards.map((b) => <button key={b} className={`chip whitespace-nowrap ${board === b ? "on" : ""}`} onClick={() => setBoard(b)}>{b}</button>)}</div>
        <div className="card flex flex-wrap gap-2 p-3">
          <select value={pick} onChange={(e) => setPick(e.target.value)} className="rounded-full border border-line bg-transparent px-3 py-2 text-sm">{boards.slice(1).map((b) => <option key={b} className="text-black">{b}</option>)}</select>
          <input value={txt} onChange={(e) => setTxt(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="發表新主題… / New topic…" className="min-w-[160px] flex-1 bg-transparent px-3 py-2 outline-none" /><button onClick={send} className="btn btn-gold !py-2">＋</button>
        </div>
        {list.map((p, i) => {
          const liked = likedLocal.includes(p.id);
          return (
            <Reveal key={p.id} delay={i * .04}>
              <div className="card overflow-hidden transition-colors hover:border-gold">
                <div className="flex flex-wrap items-center gap-3 p-4 sm:p-5">
                  <span className="chip on">{p.board}</span>
                  <button onClick={() => setOpen(open === p.id ? null : p.id)} className="min-w-[160px] flex-1 text-left"><h3 className="font-bold">{p.title}</h3><span className="text-sm text-muted">{p.user}</span></button>
                  <button onClick={() => setOpen(open === p.id ? null : p.id)} className="text-sm text-muted">💬 {p.replies}</button>
                  <motion.button whileTap={{ scale: 1.4 }} onClick={() => like(p)} className="text-sm text-muted">{liked ? "❤️" : "🤍"} {p.likes + (liked ? 1 : 0)}</motion.button>
                </div>
                <AnimatePresence>{open === p.id && <Replies id={p.id} live={live} />}</AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}
