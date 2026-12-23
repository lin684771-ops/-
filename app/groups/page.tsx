"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { groups as mock } from "@/lib/data";
import { useLive, fetchMeetups, toggleJoin, createMeetup, fetchMsgs, sendMsg, subscribeMsgs, Msg } from "@/lib/api";
import { supabase, supabaseReady } from "@/lib/supabase/client";
import { useI18n } from "@/lib/i18n";
import { PageHead, Reveal, DataNote, Empty } from "@/components/ui";
import { Meeple, Hourglass } from "@/components/art";

function useNow() { const [n, setN] = useState<number | null>(null); useEffect(() => { setN(Date.now()); const i = setInterval(() => setN(Date.now()), 30000); return () => clearInterval(i); }, []); return n; }
function fmt(ms: number, zh: boolean) {
  if (ms <= 0) return zh ? "已開始" : "Started";
  const m = Math.floor(ms / 60000), d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mm = m % 60;
  return zh ? (d ? `${d} 天 ${h} 時` : h ? `${h} 時 ${mm} 分` : `${mm} 分鐘`) : (d ? `${d}d ${h}h` : h ? `${h}h ${mm}m` : `${mm}m`);
}

function Chat({ id, live }: { id: number; live: boolean }) {
  const [msgs, setMsgs] = useState<Msg[]>([]); const [txt, setTxt] = useState("");
  const load = () => fetchMsgs(id).then((d) => d && setMsgs(d));
  useEffect(() => { if (!live) return; load(); return subscribeMsgs(id, load); }, [id, live]);
  const send = async () => { if (!txt.trim()) return; if (live) { if (await sendMsg(id, txt)) setTxt(""); } else { setMsgs([...msgs, { id: Date.now(), user: "我", text: txt }]); setTxt(""); } };
  return (
    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="w-full overflow-hidden">
      <div className="space-y-2 border-t border-line pt-3">
        {!msgs.length && <p className="text-sm text-muted">還沒有人說話，打個招呼吧。</p>}
        {msgs.map((m) => <div key={m.id} className="rounded-xl bg-line/40 px-3 py-2 text-sm"><b className="mr-2">{m.user}</b>{m.text}</div>)}
        <div className="flex gap-2"><input value={txt} onChange={(e) => setTxt(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="說點什麼… / Say hi…" className="flex-1 rounded-full border border-line bg-transparent px-4 py-2 text-sm outline-none focus:border-gold" /><button onClick={send} className="btn btn-gold !px-4 !py-2 text-sm">↵</button></div>
      </div>
    </motion.div>
  );
}

export default function Groups() {
  const { t, L, lang } = useI18n();
  const { data: groups, live, loading, reload } = useLive<any[]>(fetchMeetups, mock);
  const [joined, setJoined] = useState<number[]>([]);
  const [chat, setChat] = useState<number | null>(null);
  const [q, setQ] = useState(""); const [onlyOpen, setOnlyOpen] = useState(false); const [online, setOnline] = useState(false);
  const [form, setForm] = useState(false); const [f, setF] = useState({ game: "", place: "", at: "", seats: 4 }); const [msg, setMsg] = useState("");
  const [signed, setSigned] = useState<boolean | null>(null);
  const now = useNow(); const base = useRef<number | null>(null); if (now && base.current === null) base.current = now;
  useEffect(() => { if (supabaseReady) supabase.auth.getUser().then(({ data }) => setSigned(!!data.user)); }, []);

  const list = groups.filter((g: any) => (L(g.game) + L(g.place)).toLowerCase().includes(q.toLowerCase()) && (!onlyOpen || g.joined < g.seats) && (!online || /線上|Online/.test(L(g.place))));
  const create = async () => {
    if (!f.game.trim() || !f.at) return setMsg(lang === "zh" ? "請填遊戲與時間" : "Game and time required");
    if (!supabaseReady || !live) return setMsg(lang === "zh" ? "後端尚未連線，目前為預覽" : "Backend not connected (preview)");
    if (await createMeetup(f.game, f.place, new Date(f.at).toISOString(), f.seats)) { setForm(false); setF({ game: "", place: "", at: "", seats: 4 }); setMsg(""); reload(); } else setMsg(lang === "zh" ? "建立失敗" : "Failed");
  };

  return (
    <>
      <PageHead title={t("nav.groups")} note={<DataNote live={live} loading={loading} />} />
      <div className="mx-auto max-w-4xl space-y-4 px-4 sm:px-5">
        <div className="flex flex-wrap items-center gap-2">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={lang === "zh" ? "搜尋遊戲或地點…" : "Search game or place…"} className="card min-w-[160px] flex-1 bg-transparent px-4 py-2.5 outline-none focus:border-gold" />
          <button className={`chip ${onlyOpen ? "on" : ""}`} onClick={() => setOnlyOpen(!onlyOpen)}>{lang === "zh" ? "還有空位" : "Open seats"}</button>
          <button className={`chip ${online ? "on" : ""}`} onClick={() => setOnline(!online)}>{lang === "zh" ? "線上" : "Online"}</button>
          <button className="btn btn-red !px-4 !py-2 text-sm" onClick={() => setForm(!form)}>＋ {lang === "zh" ? "開團" : "New"}</button>
        </div>

        <AnimatePresence>{form && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="card grid gap-3 p-4 sm:grid-cols-2 sm:p-5">
              {signed === false && <p className="text-sm text-gold sm:col-span-2">{lang === "zh" ? "開團需要先「入場」登入。" : "Please sign in to host."} <a href="/login" className="underline">{t("nav.login")}</a></p>}
              <input value={f.game} onChange={(e) => setF({ ...f, game: e.target.value })} placeholder={lang === "zh" ? "遊戲名稱" : "Game"} className="rounded-xl border border-line bg-transparent px-4 py-2.5 outline-none focus:border-gold" />
              <input value={f.place} onChange={(e) => setF({ ...f, place: e.target.value })} placeholder={lang === "zh" ? "地點（或填「線上」）" : "Place (or Online)"} className="rounded-xl border border-line bg-transparent px-4 py-2.5 outline-none focus:border-gold" />
              <input type="datetime-local" value={f.at} onChange={(e) => setF({ ...f, at: e.target.value })} className="rounded-xl border border-line bg-transparent px-4 py-2.5 outline-none focus:border-gold" />
              <label className="flex items-center gap-3 text-sm">{lang === "zh" ? "人數" : "Seats"}<input type="number" min={2} max={12} value={f.seats} onChange={(e) => setF({ ...f, seats: +e.target.value })} className="w-20 rounded-xl border border-line bg-transparent px-3 py-2 outline-none" /></label>
              <div className="flex items-center gap-3 sm:col-span-2"><button onClick={create} className="btn btn-gold !py-2">{lang === "zh" ? "發佈" : "Publish"}</button>{msg && <span className="text-sm text-gold">{msg}</span>}</div>
            </div>
          </motion.div>
        )}</AnimatePresence>

        {!list.length ? <Empty /> : list.map((g: any, i: number) => {
          const me = live ? !!g.mine : joined.includes(g.id); const n = live ? g.joined : g.joined + (me ? 1 : 0);
          const full = n >= g.seats && !me; const seatsLeft = Math.max(0, g.seats - n);
          const startMs = g.startsAt ? new Date(g.startsAt).getTime() : g.inHours != null && base.current ? base.current + g.inHours * 3600000 : null; const left = startMs && now ? startMs - now : null;
          return (
            <Reveal key={g.id} delay={i * .06}>
              <div className="card flex flex-wrap items-center gap-4 p-4 sm:gap-5 sm:p-6">
                <div className="display grid h-20 w-20 place-items-center rounded-2xl bg-dice text-3xl font-bold text-white">{g.when.slice(3, 5)}<small className="text-xs">/{g.when.slice(0, 2)}</small></div>
                <div className="min-w-[200px] flex-1"><h3 className="display text-3xl font-bold">{L(g.game)}</h3>
                  <p className="text-muted">📍 {L(g.place)} · {g.when.slice(6)} · {t("host")}：{g.host}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    {left !== null && <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold ${left < 86400000 && left > 0 ? "bg-dice text-ink" : "bg-line"}`}><Hourglass size={14} />{left > 0 ? (lang === "zh" ? "還有 " : "in ") : ""}{fmt(left, lang === "zh")}</span>}
                    <span className={`rounded-full px-3 py-1 text-sm font-bold ${full ? "bg-line text-muted" : seatsLeft <= 1 ? "bg-[#E8564A] text-white" : "bg-gold text-ink"}`}>{full ? (lang === "zh" ? "已額滿" : "Full") : lang === "zh" ? `剩 ${seatsLeft} 名額` : `${seatsLeft} left`}</span>
                  </div>
                  <div className="mt-2 flex gap-1">{Array.from({ length: g.seats }).map((_, k) => <motion.span key={k} animate={{ scale: k === n - 1 && me ? [1, 1.5, 1] : 1, y: k === n - 1 && me ? [0, -8, 0] : 0 }}><Meeple size={26} face={false} color={k < n ? "#F2C14E" : "rgba(143,166,201,.3)"} /></motion.span>)}</div></div>
                <div className="flex flex-col gap-2">
                  <button disabled={full} onClick={() => live ? toggleJoin(g.id, me).then(reload) : setJoined(me ? joined.filter((x) => x !== g.id) : [...joined, g.id])} className={`btn ${me ? "btn-gold" : "btn-red"} disabled:opacity-50`}>{me ? `✓ ${t("joined")}` : full ? (lang === "zh" ? "已額滿" : "Full") : t("join")}</button>
                  <button onClick={() => setChat(chat === g.id ? null : g.id)} className="chip text-center">💬 {lang === "zh" ? "團內聊天" : "Chat"}</button>
                </div>
                <AnimatePresence>{chat === g.id && <Chat id={g.id} live={live} />}</AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}
