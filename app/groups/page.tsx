"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { groups as mock } from "@/lib/data";
import { useLive, fetchMeetups, toggleJoin, createMeetup, fetchMsgs, sendMsg, subscribeMsgs, Msg } from "@/lib/api";
import { supabase, supabaseReady } from "@/lib/supabase/client";
import { useI18n } from "@/lib/i18n";
import { PageHead, Reveal, DataNote, Empty, FilterPanel } from "@/components/ui";
import { Meeple, Hourglass } from "@/components/art";

const REGIONS = ["台北", "新北", "桃園", "台中", "台南", "高雄", "線上"];
const PLAY_KINDS = ["桌遊", "劇本殺", "TRPG", "Larp", "小遊戲"];
const EVENT_KINDS = ["桌遊市集", "設計工作坊", "比賽", "展覽", "講座"];
const KINDS = [...PLAY_KINDS, ...EVENT_KINDS];
const isEvent = (g: any) => EVENT_KINDS.includes(g.kind);
const SLOTS: [string, string, (h: number) => boolean][] = [["早上", "Morning", (h) => h >= 6 && h < 12], ["下午", "Afternoon", (h) => h >= 12 && h < 18], ["晚上", "Evening", (h) => h >= 18 || h < 6]];
const hourOf = (g: any) => (g.startsAt ? new Date(g.startsAt).getHours() : parseInt((g.when || "00:00").slice(6, 8)));
function useNow() { const [n, setN] = useState<number | null>(null); useEffect(() => { setN(Date.now()); const i = setInterval(() => setN(Date.now()), 30000); return () => clearInterval(i); }, []); return n; }
function fmt(ms: number, zh: boolean) {
  if (ms <= 0) return zh ? "已開始" : "Started";
  const m = Math.floor(ms / 60000), d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mm = m % 60;
  return zh ? (d ? `${d} 天 ${h} 時` : h ? `${h} 時 ${mm} 分` : `${mm} 分鐘`) : (d ? `${d}d ${h}h` : h ? `${h}h ${mm}m` : `${mm}m`);
}

function Chat({ id, live, me }: { id: number; live: boolean; me: boolean }) {
  const [msgs, setMsgs] = useState<Msg[]>([]); const [txt, setTxt] = useState("");
  const load = () => fetchMsgs(id).then((d) => d && setMsgs(d));
  useEffect(() => { if (!live) return; load(); return subscribeMsgs(id, load); }, [id, live]);
  const send = async () => { if (!txt.trim()) return; if (live) { if (await sendMsg(id, txt)) setTxt(""); } else { setMsgs([...msgs, { id: Date.now(), user: "我", text: txt }]); setTxt(""); } };
  return (
    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="w-full overflow-hidden">
      <div className="space-y-2 border-t border-line pt-3">
        <p className="text-xs text-muted">這是成員聊天室，用來約集合地點與時間；任何人可看，參加後才能發言。</p>
        {!msgs.length && <p className="text-sm text-muted">還沒有人說話，打個招呼吧。</p>}
        {msgs.map((m) => <div key={m.id} className="rounded-xl bg-line/40 px-3 py-2 text-sm"><b className="mr-2">{m.user}</b>{m.text}</div>)}
        {!me ? <p className="rounded-xl bg-line/40 px-3 py-2 text-sm text-gold">先按「我要參加／報名」才能發言。</p> : <div className="flex gap-2"><input value={txt} onChange={(e) => setTxt(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="說點什麼… / Say hi…" className="flex-1 rounded-full border border-line bg-transparent px-4 py-2 text-sm outline-none focus:border-gold" /><button onClick={send} className="btn btn-gold !px-4 !py-2 text-sm">↵</button></div>}
      </div>
    </motion.div>
  );
}

export default function Groups() {
  const { t, L, lang, tx } = useI18n();
  const { data: groups, live, loading, reload } = useLive<any[]>(fetchMeetups, mock);
  const [joined, setJoined] = useState<number[]>([]);
  const [chat, setChat] = useState<number | null>(null);
  const [q, setQ] = useState(""); const [onlyOpen, setOnlyOpen] = useState(false);
  const [region, setRegion] = useState(""); const [kind, setKind] = useState(""); const [slot, setSlot] = useState(-1); const [within, setWithin] = useState(0); const [mode, setMode] = useState<"" | "play" | "event">("");
  const [form, setForm] = useState(false); const [f, setF] = useState({ game: "", place: "", at: "", seats: 4, kind: "桌遊", region: "台北" }); const [msg, setMsg] = useState("");
  const [signed, setSigned] = useState<boolean | null>(null);
  const now = useNow(); const base = useRef<number | null>(null); if (now && base.current === null) base.current = now;
  useEffect(() => { if (supabaseReady) supabase.auth.getUser().then(({ data }) => setSigned(!!data.user)); }, []);

  const startOf = (g: any) => (g.startsAt ? new Date(g.startsAt).getTime() : g.inHours != null && base.current ? base.current + g.inHours * 3600000 : null);
  const regionOf = (g: any) => g.region || REGIONS.find((x) => L(g.place).includes(x)) || "";
  const list = groups.filter((g: any) => (L(g.game) + L(g.place)).toLowerCase().includes(q.toLowerCase()) && (!onlyOpen || g.joined < g.seats)
    && (!region || regionOf(g) === region) && (!kind || (g.kind ?? "桌遊") === kind) && (!mode || (mode === "event") === isEvent(g)) && (slot < 0 || SLOTS[slot][2](hourOf(g)))
    && (!within || (startOf(g) != null && now != null && startOf(g)! - now <= within * 86400000)));
  const create = async () => {
    if (!f.game.trim() || !f.at) return setMsg(lang === "zh" ? "請填遊戲與時間" : "Game and time required");
    if (!supabaseReady || !live) return setMsg(lang === "zh" ? "後端尚未連線，目前為預覽" : "Backend not connected (preview)");
    if (await createMeetup(f.game, f.place, new Date(f.at).toISOString(), f.seats, f.kind, f.region)) { setForm(false); setF({ game: "", place: "", at: "", seats: 4, kind: "桌遊", region: "台北" }); setMsg(""); reload(); } else setMsg(lang === "zh" ? "建立失敗" : "Failed");
  };

  return (
    <>
      <PageHead title={lang === "zh" ? "活動・揪團" : "Events & Meetups"} sub={lang === "zh" ? "揪人玩一局，或參加桌遊市集、設計工作坊、比賽等活動。" : "Find a game night, or join markets, workshops and tournaments."} note={<DataNote live={live} loading={loading} />} />
      <div className="mx-auto max-w-4xl space-y-4 px-4 sm:px-5">
        <div className="flex flex-wrap items-center gap-2">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={lang === "zh" ? "搜尋遊戲或地點…" : "Search game or place…"} className="card min-w-[160px] flex-1 bg-transparent px-4 py-2.5 outline-none focus:border-gold" />
          <button className={`chip ${onlyOpen ? "on" : ""}`} onClick={() => setOnlyOpen(!onlyOpen)}>{lang === "zh" ? "還有空位" : "Open seats"}</button>
          <button className="btn btn-red !px-4 !py-2 text-sm" onClick={() => setForm(!form)}>＋ {lang === "zh" ? "發起" : "New"}</button>
        </div>

        <div className="flex gap-2">{([["", "全部", "All"], ["play", "揪團", "Meetups"], ["event", "活動", "Events"]] as const).map(([v, zt, en]) => <button key={v} className={`chip ${mode === v ? "on" : ""}`} onClick={() => setMode(v)}>{lang === "zh" ? zt : en}</button>)}</div>
        <FilterPanel count={[region, kind, slot >= 0, within].filter(Boolean).length}>
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2"><span className="w-12 text-sm text-muted">{lang === "zh" ? "地區" : "Area"}</span>{REGIONS.map((x) => <button key={x} className={`chip ${region === x ? "on" : ""}`} onClick={() => setRegion(region === x ? "" : x)}>{tx(x)}</button>)}</div>
            <div className="flex flex-wrap items-center gap-2"><span className="w-12 text-sm text-muted">{lang === "zh" ? "類型" : "Type"}</span>{KINDS.map((x) => <button key={x} className={`chip ${kind === x ? "on" : ""}`} onClick={() => setKind(kind === x ? "" : x)}>{tx(x)}</button>)}</div>
            <div className="flex flex-wrap items-center gap-2"><span className="w-12 text-sm text-muted">{lang === "zh" ? "時段" : "Slot"}</span>{SLOTS.map(([zt, en], i) => <button key={zt} className={`chip ${slot === i ? "on" : ""}`} onClick={() => setSlot(slot === i ? -1 : i)}>{lang === "zh" ? zt : en}</button>)}</div>
            <div className="flex flex-wrap items-center gap-2"><span className="w-12 text-sm text-muted">{lang === "zh" ? "何時" : "When"}</span>{([[1, "24 小時內", "24h"], [7, "一週內", "7 days"], [30, "一個月內", "30 days"]] as const).map(([d, zt, en]) => <button key={d} className={`chip ${within === d ? "on" : ""}`} onClick={() => setWithin(within === d ? 0 : d)}>{lang === "zh" ? zt : en}</button>)}</div>
            <button className="text-sm text-muted underline" onClick={() => { setRegion(""); setKind(""); setSlot(-1); setWithin(0); }}>{lang === "zh" ? "清除篩選" : "Clear"}</button>
          </div>
        </FilterPanel>

        <AnimatePresence>{form && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="card grid gap-3 p-4 sm:grid-cols-2 sm:p-5">
              {signed === false && <p className="text-sm text-gold sm:col-span-2">{lang === "zh" ? "開團需要先「入場」登入。" : "Please sign in to host."} <a href="/login" className="underline">{t("nav.login")}</a></p>}
              <input value={f.game} onChange={(e) => setF({ ...f, game: e.target.value })} placeholder={lang === "zh" ? "遊戲名稱" : "Game"} className="rounded-xl border border-line bg-transparent px-4 py-2.5 outline-none focus:border-gold" />
              <input value={f.place} onChange={(e) => setF({ ...f, place: e.target.value })} placeholder={lang === "zh" ? "地點（或填「線上」）" : "Place (or Online)"} className="rounded-xl border border-line bg-transparent px-4 py-2.5 outline-none focus:border-gold" />
              <input type="datetime-local" value={f.at} onChange={(e) => setF({ ...f, at: e.target.value })} className="rounded-xl border border-line bg-transparent px-4 py-2.5 outline-none focus:border-gold" />
              <select value={f.region} onChange={(e) => setF({ ...f, region: e.target.value })} className="rounded-xl border border-line bg-transparent px-4 py-2.5">{REGIONS.map((x) => <option key={x} className="text-black">{x}</option>)}</select>
              <select value={f.kind} onChange={(e) => setF({ ...f, kind: e.target.value })} className="rounded-xl border border-line bg-transparent px-4 py-2.5">{KINDS.map((x) => <option key={x} className="text-black">{x}</option>)}</select>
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
                  <div className="mt-1 flex gap-1.5"><span className="rounded-full border border-line px-2 text-xs text-muted">{tx(g.kind ?? "桌遊")}</span>{regionOf(g) && <span className="rounded-full border border-line px-2 text-xs text-muted">{tx(regionOf(g))}</span>}</div>
                  <p className="text-muted">📍 {L(g.place)} · {g.when.slice(6)} · {isEvent(g) ? (lang === "zh" ? "主辦" : "Organizer") : t("host")}：{g.host}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    {left !== null && <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold ${left < 86400000 && left > 0 ? "bg-dice text-ink" : "bg-line"}`}><Hourglass size={14} />{left > 0 ? (lang === "zh" ? "還有 " : "in ") : ""}{fmt(left, lang === "zh")}</span>}
                    <span className={`rounded-full px-3 py-1 text-sm font-bold ${full ? "bg-line text-muted" : seatsLeft <= 1 ? "bg-[#E8564A] text-white" : "bg-gold text-ink"}`}>{full ? (lang === "zh" ? "已額滿" : "Full") : lang === "zh" ? (isEvent(g) ? `剩 ${seatsLeft} 席` : `剩 ${seatsLeft} 名額`) : `${seatsLeft} left`}</span>
                  </div>
                  {isEvent(g) ? <div className="mt-2 h-2 overflow-hidden rounded-full bg-line"><div className="h-full bg-gold" style={{ width: `${Math.min(100, (n / g.seats) * 100)}%` }} /></div> : <div className="mt-2 flex gap-1">{Array.from({ length: Math.min(g.seats, 12) }).map((_, k) => <motion.span key={k} animate={{ scale: k === n - 1 && me ? [1, 1.5, 1] : 1, y: k === n - 1 && me ? [0, -8, 0] : 0 }}><Meeple size={26} face={false} color={k < n ? "#F2C14E" : "rgba(143,166,201,.3)"} /></motion.span>)}</div>}</div>
                <div className="flex w-full items-stretch gap-2 sm:w-auto sm:flex-col">
                  <button disabled={full} onClick={() => live ? toggleJoin(g.id, me).then(reload) : setJoined(me ? joined.filter((x) => x !== g.id) : [...joined, g.id])} className={`btn flex-1 justify-center ${me ? "btn-gold" : "btn-red"} disabled:opacity-50`}>{me ? `✓ ${t("joined")}` : full ? (lang === "zh" ? "已額滿" : "Full") : isEvent(g) ? (lang === "zh" ? "我要報名" : "Register") : t("join")}</button>
                  <button onClick={() => setChat(chat === g.id ? null : g.id)} className={`chip flex-1 justify-center text-center ${chat === g.id ? "on" : ""}`}>💬 {isEvent(g) ? (lang === "zh" ? "討論" : "Talk") : (lang === "zh" ? "團聊" : "Chat")}</button>
                </div>
                <AnimatePresence>{chat === g.id && <Chat id={g.id} live={live} me={me} />}</AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}
