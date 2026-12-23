"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { posts as mock, boards } from "@/lib/data";
import { useLive, fetchThreads, createPost, fetchReplies, postReply, likePost, Thread } from "@/lib/api";
import { supabaseReady } from "@/lib/supabase/client";
import { useI18n } from "@/lib/i18n";
import { DataNote, TimeChips, TimeRange, inRange, FilterPanel, Row } from "@/components/ui";
import { Meeple } from "@/components/art";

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
  const { lang, tx } = useI18n(); const zh = lang === "zh";
  const { data: threads, live, loading, reload } = useLive<Thread[]>(fetchThreads, fallback);
  const [board, setBoard] = useState("全部"); const [open, setOpen] = useState<number | null>(null);
  const [q, setQ] = useState(""); const [range, setRange] = useState<TimeRange>("all"); const [sort, setSort] = useState<"new" | "hot">("new");
  const [compose, setCompose] = useState(false); const [txt, setTxt] = useState(""); const [pick, setPick] = useState("新手討論"); const [msg, setMsg] = useState("");
  const [likedLocal, setLiked] = useState<number[]>([]);
  const list = threads.filter((p) => (board === "全部" || p.board === board) && inRange(p.ageDays, range) && (p.title + p.user + p.board).toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (sort === "hot" ? b.likes + b.replies - (a.likes + a.replies) : 0));
  const send = async () => {
    if (!txt.trim()) return;
    if (!supabaseReady || !live) return setMsg(zh ? "後端尚未連線，目前為預覽" : "Backend not connected (preview)");
    if (await createPost(pick, txt)) { setTxt(""); setCompose(false); setMsg(""); reload(); } else setMsg(zh ? "發文失敗，請先登入" : "Failed — sign in first");
  };
  const like = (p: Thread) => { if (live) likePost(p.id).then(reload); else setLiked(likedLocal.includes(p.id) ? likedLocal.filter((x) => x !== p.id) : [...likedLocal, p.id]); };
  return (
    <>
      <div className="mx-auto max-w-2xl px-4 pb-3 pt-2 sm:px-5">
        <div className="flex items-center gap-3">
          <h1 className="display flex-1 text-3xl font-bold sm:text-4xl">{zh ? "討論社區" : "Community"}</h1>
          <DataNote live={live} loading={loading} />
          <button onClick={() => setCompose(true)} className="btn btn-gold !px-4 !py-2 text-sm whitespace-nowrap">✏️ {zh ? "發文" : "Post"}</button>
        </div>
        <div className="card mt-4 flex items-center gap-2 px-4 py-2.5"><span>🔍</span><input value={q} onChange={(e) => setQ(e.target.value)} placeholder={zh ? "搜尋貼文、作者、看板…" : "Search posts, people, boards…"} className="flex-1 bg-transparent outline-none" />{q && <button onClick={() => setQ("")} className="text-muted">✕</button>}</div>
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">{boards.map((b) => <button key={b} className={`chip whitespace-nowrap ${board === b ? "on" : ""}`} onClick={() => setBoard(b)}>{tx(b)}</button>)}</div>
        <div className="mt-2"><FilterPanel count={(range !== "all" ? 1 : 0) + (sort !== "new" ? 1 : 0)}>
          <TimeChips value={range} onChange={setRange} />
          <Row label={zh ? "排序" : "Sort"}><button className={`chip ${sort === "new" ? "on" : ""}`} onClick={() => setSort("new")}>{zh ? "最新" : "New"}</button><button className={`chip ${sort === "hot" ? "on" : ""}`} onClick={() => setSort("hot")}>{zh ? "熱門" : "Hot"}</button></Row>
        </FilterPanel></div>
      </div>

      <AnimatePresence>{compose && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[90] grid place-items-end bg-black/60 sm:place-items-center" onClick={() => setCompose(false)}>
          <motion.div initial={{ y: 60 }} animate={{ y: 0 }} exit={{ y: 60 }} onClick={(e) => e.stopPropagation()} className="card w-full max-w-lg space-y-3 !rounded-b-none p-5 sm:!rounded-b-[24px]" style={{ background: "var(--card)" }}>
            <div className="flex items-center justify-between"><b className="display text-xl">{zh ? "發表新主題" : "New topic"}</b><button onClick={() => setCompose(false)}>✕</button></div>
            <select value={pick} onChange={(e) => setPick(e.target.value)} className="w-full rounded-xl border border-line bg-transparent px-3 py-2">{boards.slice(1).map((b) => <option key={b} className="text-black">{b}</option>)}</select>
            <textarea value={txt} onChange={(e) => setTxt(e.target.value)} rows={4} autoFocus placeholder={zh ? "有什麼想聊的？" : "What's on your mind?"} className="w-full rounded-xl border border-line bg-transparent px-4 py-3 outline-none focus:border-gold" />
            <div className="flex items-center gap-3"><button onClick={send} className="btn btn-gold">{zh ? "發佈" : "Publish"}</button>{msg && <span className="text-sm text-gold">{msg}</span>}</div>
          </motion.div>
        </motion.div>
      )}</AnimatePresence>

      <div className="mx-auto max-w-2xl divide-y divide-line px-4 sm:px-5">
        {!list.length && <p className="py-16 text-center text-muted">{zh ? "沒有符合的貼文" : "No posts"}</p>}
        {list.map((p) => {
          const liked = likedLocal.includes(p.id);
          return (
            <div key={p.id} className="py-4">
              <div className="flex gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-line"><Meeple size={26} color={["#F28C38", "#3FA7A0", "#6C8CF0", "#E8708A", "#F2C14E"][p.id % 5]} /></div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-sm"><b>{p.user}</b><span className="rounded-full border border-line px-2 text-xs text-muted">{tx(p.board)}</span>{p.ageDays != null && <span className="text-xs text-muted">{p.ageDays === 0 ? (zh ? "今天" : "today") : zh ? `${p.ageDays} 天前` : `${p.ageDays}d`}</span>}</div>
                  <p className="mt-1 break-words text-[17px] leading-snug">{p.title}</p>
                  <div className="mt-2 flex gap-5 text-sm text-muted">
                    <motion.button whileTap={{ scale: 1.4 }} onClick={() => like(p)} className="min-h-[36px] pr-2 hover:text-gold">{liked ? "❤️" : "🤍"} {p.likes + (liked ? 1 : 0)}</motion.button>
                    <button onClick={() => setOpen(open === p.id ? null : p.id)} className="min-h-[36px] pr-2 hover:text-gold">💬 {p.replies}</button>
                  </div>
                </div>
              </div>
              <AnimatePresence>{open === p.id && <div className="ml-12"><Replies id={p.id} live={live} /></div>}</AnimatePresence>
            </div>
          );
        })}
      </div>
    </>
  );
}
