"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { hosts } from "@/lib/data";
import { supabase, supabaseReady } from "@/lib/supabase/client";
import { useI18n } from "@/lib/i18n";
import { PageHead, Reveal, FilterPanel, Row } from "@/components/ui";
import SectionTabs from "@/components/SectionTabs";
import { Meeple } from "@/components/art";

const KINDS: [string, string, string][] = [["teach", "教學主持", "Teaching"], ["murder", "劇本殺 DM", "Murder-mystery DM"], ["trpg", "TRPG GM", "TRPG GM"]];
const REGIONS = ["台北", "台中", "高雄", "線上"];

export default function Hosts() {
  const { L, lang, tx } = useI18n(); const zh = lang === "zh";
  const [kind, setKind] = useState(""); const [region, setRegion] = useState(""); const [q, setQ] = useState(""); const [sort, setSort] = useState("rating");
  const [book, setBook] = useState<number | null>(null); const [more, setMore] = useState<number | null>(null); const [f, setF] = useState({ at: "", people: 4, note: "" }); const [msg, setMsg] = useState("");
  const list = hosts.filter((h) => (!kind || h.kind === kind) && (!region || h.region === region) && (h.name + h.games.join("")).toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (sort === "price" ? a.price - b.price : sort === "sessions" ? b.sessions - a.sessions : b.rating - a.rating));
  const submit = async (id: number) => {
    if (!f.at) return setMsg(zh ? "請選擇日期時間" : "Pick a date");
    if (!supabaseReady) return setMsg(zh ? "預覽模式：後端連線後會送出預約" : "Preview only");
    const { data } = await supabase.auth.getUser(); if (!data.user) return setMsg(zh ? "請先登入" : "Sign in first");
    const r = await supabase.from("host_bookings").insert({ host_id: String(id), starts_at: new Date(f.at).toISOString(), people: f.people, note: f.note });
    setMsg(r.error ? (zh ? "送出失敗（資料表尚未建立）" : "Failed") : (zh ? "✓ 已送出預約，等待主持人確認" : "✓ Request sent")); if (!r.error) setBook(null);
  };
  return (
    <>
      <PageHead title={zh ? "找主持人" : "Find a Host"} sub={zh ? "預約桌遊教學主持，或劇本殺 DM／TRPG GM 帶團。" : "Book a teaching host, murder-mystery DM or TRPG GM."} />
      <SectionTabs set="find" />
      <div className="mx-auto max-w-4xl space-y-4 px-4 sm:px-5">
        <div className="card flex items-center gap-2 px-4 py-2.5"><span>🔍</span><input value={q} onChange={(e) => setQ(e.target.value)} placeholder={zh ? "搜尋主持人或擅長遊戲…" : "Search…"} className="flex-1 bg-transparent outline-none" /></div>
        <FilterPanel count={[kind, region, sort !== "rating"].filter(Boolean).length}>
          <Row label={zh ? "類型" : "Type"}><button className={`chip ${!kind ? "on" : ""}`} onClick={() => setKind("")}>{zh ? "全部" : "All"}</button>{KINDS.map(([v, zt, en]) => <button key={v} className={`chip ${kind === v ? "on" : ""}`} onClick={() => setKind(kind === v ? "" : v)}>{zh ? zt : en}</button>)}</Row>
          <Row label={zh ? "地區" : "Area"}>{REGIONS.map((x) => <button key={x} className={`chip ${region === x ? "on" : ""}`} onClick={() => setRegion(region === x ? "" : x)}>{tx(x)}</button>)}</Row>
          <Row label={zh ? "排序" : "Sort"}>{([["rating", "評分", "Rating"], ["sessions", "場次最多", "Most sessions"], ["price", "價格低到高", "Price"]] as const).map(([v, zt, en]) => <button key={v} className={`chip ${sort === v ? "on" : ""}`} onClick={() => setSort(v)}>{zh ? zt : en}</button>)}</Row>
        </FilterPanel>
        {list.map((h, i) => (
          <Reveal key={h.id} delay={i * .05}><div className="card p-4 sm:p-5">
            <div className="flex gap-4"><div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-line"><Meeple size={38} color={["#F2493A", "#3FA7A0", "#6C8CF0", "#F2C14E", "#E8708A"][h.id % 5]} /></div>
              <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="display text-2xl font-bold">{h.name}</h3><span className="rounded-full border border-gold px-2 text-xs text-gold">{zh ? KINDS.find((k) => k[0] === h.kind)![1] : KINDS.find((k) => k[0] === h.kind)![2]}</span><span className="rounded-full border border-line px-2 text-xs text-muted">{tx(h.region)}</span></div>
                <p className="text-sm text-muted">★ {h.rating} · {h.sessions} {zh ? "場" : "sessions"} · NT$ {h.price}/{zh ? "場" : "session"}</p>
                <p className="mt-1 text-sm">{L(h.bio)}</p>
                {more === h.id && <><p className="mt-2 text-xs text-muted">{zh ? "擅長：" : "Games: "}{h.games.join("、")}</p><p className="text-xs text-muted">{zh ? "可約時段：" : "Slots: "}{h.slots.join("、")}</p></>}</div></div>
            <div className="mt-3 flex items-center justify-between"><button className="min-h-[36px] text-sm text-gold underline" onClick={() => setMore(more === h.id ? null : h.id)}>{more === h.id ? (zh ? "收合" : "Less") : (zh ? "擅長遊戲與時段" : "Details")}</button><button className="btn btn-red !py-2 text-sm" onClick={() => { setBook(book === h.id ? null : h.id); setMsg(""); }}>{zh ? "預約" : "Book"}</button></div>
            <AnimatePresence>{book === h.id && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <div className="mt-3 grid gap-3 border-t border-line pt-3 sm:grid-cols-2">
                  <input type="datetime-local" value={f.at} onChange={(e) => setF({ ...f, at: e.target.value })} className="rounded-xl border border-line bg-transparent px-4 py-2.5 outline-none focus:border-gold" />
                  <label className="flex items-center gap-3 text-sm">{zh ? "人數" : "People"}<input type="number" min={1} max={20} value={f.people} onChange={(e) => setF({ ...f, people: +e.target.value })} className="w-20 rounded-xl border border-line bg-transparent px-3 py-2 outline-none" /></label>
                  <input value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} placeholder={zh ? "想玩的遊戲／地點／備註" : "Game / place / notes"} className="rounded-xl border border-line bg-transparent px-4 py-2.5 outline-none focus:border-gold sm:col-span-2" />
                  <div className="flex items-center gap-3 sm:col-span-2"><button className="btn btn-gold !py-2" onClick={() => submit(h.id)}>{zh ? "送出預約" : "Send request"}</button>{msg && <span className="text-sm text-gold">{msg}</span>}</div>
                </div></motion.div>)}</AnimatePresence>
          </div></Reveal>))}
        {!list.length && <p className="py-12 text-center text-muted">{zh ? "沒有符合的主持人" : "No hosts"}</p>}
      </div>
    </>
  );
}
