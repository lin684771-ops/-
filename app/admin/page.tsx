"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchIsAdmin, fetchAllSubmissions, reviewSubmission, AdminRow } from "@/lib/api";
import { supabaseReady } from "@/lib/supabase/client";
import { useI18n } from "@/lib/i18n";
import { PageHead } from "@/components/ui";

const TYPE: Record<string, string> = { murder: "劇本殺", trpg: "TRPG", pnp: "PnP", gear: "配件", game: "桌遊資訊" };
const LABEL: Record<string, string> = { players: "人數", duration: "時長(分)", difficulty: "難度", price: "價格", url: "連結", tags: "標籤", desc: "簡介", system: "系統", kind: "類型", game: "對應桌遊", vendor: "賣家", buy: "購買連結", video: "影片" };
const ST: Record<string, [string, string]> = { pending: ["待審", "bg-gold text-ink"], approved: ["已上架", "bg-[#3FA7A0] text-ink"], rejected: ["未通過", "bg-[#E8564A] text-white"] };

export default function Admin() {
  const { lang } = useI18n(); const zh = lang === "zh";
  const [ok, setOk] = useState<boolean | null>(null); const [rows, setRows] = useState<AdminRow[]>([]);
  const [tab, setTab] = useState("pending"); const [type, setType] = useState(""); const [open, setOpen] = useState<number | null>(null);
  const [note, setNote] = useState<Record<number, string>>({}); const [busy, setBusy] = useState<number | null>(null); const [err, setErr] = useState("");
  const load = () => fetchAllSubmissions().then((d) => d && setRows(d));
  useEffect(() => { if (!supabaseReady) return setOk(false); fetchIsAdmin().then((a) => { setOk(a); if (a) load(); }); }, []);
  const act = async (r: AdminRow, status: "pending" | "approved" | "rejected") => {
    if (status === "rejected" && !(note[r.id] ?? "").trim()) return setErr(zh ? "退稿請填寫原因" : "Reason required");
    setErr(""); setBusy(r.id); const done = await reviewSubmission(r.id, status, status === "rejected" ? note[r.id] : undefined); setBusy(null);
    if (done) load(); else setErr(zh ? "操作失敗（權限或資料表）" : "Failed");
  };
  const count = (s: string) => rows.filter((r) => r.status === s).length;
  const list = rows.filter((r) => r.status === tab && (!type || r.type === type));
  return (
    <>
      <PageHead title={zh ? "投稿審核" : "Review queue"} sub={zh ? "審核創作者投稿：通過後立即出現在對應頁面。" : "Approve or reject creator submissions."} />
      <div className="mx-auto max-w-3xl px-4 sm:px-5">
        {ok === null && <p className="text-muted">…</p>}
        {ok === false && <div className="card p-6 text-center"><p>{zh ? "你沒有管理員權限，或尚未登入。" : "Admins only."}</p><Link href="/login?next=/admin" className="btn btn-gold mt-4">{zh ? "登入" : "Sign in"}</Link></div>}
        {ok && <>
          <div className="mb-3 flex flex-wrap gap-2">{(["pending", "approved", "rejected"] as const).map((s) => <button key={s} className={`chip ${tab === s ? "on" : ""}`} onClick={() => setTab(s)}>{ST[s][0]} ({count(s)})</button>)}</div>
          <div className="mb-5 flex gap-2 overflow-x-auto" data-noswipe><button className={`chip ${!type ? "on" : ""}`} onClick={() => setType("")}>{zh ? "全部類型" : "All"}</button>{Object.entries(TYPE).map(([k, v]) => <button key={k} className={`chip whitespace-nowrap ${type === k ? "on" : ""}`} onClick={() => setType(type === k ? "" : k)}>{v}</button>)}</div>
          {err && <p className="mb-3 text-sm text-[#E8564A]">{err}</p>}
          {!list.length && <p className="py-12 text-center text-muted">{zh ? "沒有項目" : "Nothing here"}</p>}
          <div className="space-y-3">{list.map((r) => (
            <div key={r.id} className="card p-4">
              <button onClick={() => setOpen(open === r.id ? null : r.id)} className="flex w-full items-center gap-3 text-left">
                <span className="rounded-full border border-gold px-2 text-xs text-gold">{TYPE[r.type]}</span>
                <span className="min-w-0 flex-1 truncate font-bold">{r.title}</span>
                <span className="text-xs text-muted">{r.author} · {r.created_at?.slice(5, 10)}</span><span className="text-muted">{open === r.id ? "▴" : "▾"}</span>
              </button>
              {open === r.id && <div className="mt-3 space-y-1 border-t border-line pt-3 text-sm">
                {Object.entries(r.data).filter(([, v]) => v !== "" && v != null && !(Array.isArray(v) && !v.length)).map(([k, v]) => (
                  <div key={k} className="flex gap-2"><span className="w-20 shrink-0 text-muted">{LABEL[k] ?? k}</span>
                    {/^https?:\/\//.test(String(v)) ? <a href={String(v)} target="_blank" rel="noopener noreferrer nofollow" className="min-w-0 break-all text-gold underline">{String(v)} ↗</a> : <span className="min-w-0 break-words">{Array.isArray(v) ? v.join("、") : String(v)}</span>}</div>))}
                {r.note && <p className="text-muted">{zh ? "備註：" : "Note: "}{r.note}</p>}
              </div>}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className={`rounded-full px-3 py-0.5 text-xs font-bold ${ST[r.status][1]}`}>{ST[r.status][0]}</span>
                {r.status !== "approved" && <button disabled={busy === r.id} onClick={() => act(r, "approved")} className="btn btn-gold !px-4 !py-1.5 text-sm">✓ {zh ? "通過" : "Approve"}</button>}
                {r.status === "pending" && <><input value={note[r.id] ?? ""} onChange={(e) => setNote({ ...note, [r.id]: e.target.value })} placeholder={zh ? "退稿原因" : "Reason"} className="min-w-[120px] flex-1 rounded-full border border-line bg-transparent px-3 py-1.5 text-sm outline-none focus:border-gold" /><button disabled={busy === r.id} onClick={() => act(r, "rejected")} className="btn !px-4 !py-1.5 text-sm">✕ {zh ? "退稿" : "Reject"}</button></>}
                {r.status !== "pending" && <button disabled={busy === r.id} onClick={() => act(r, "pending")} className="text-sm text-muted underline">{zh ? "改回待審／下架" : "Back to pending"}</button>}
              </div>
            </div>))}</div>
        </>}
      </div>
    </>
  );
}
