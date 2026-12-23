"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { fetchIsAdmin, submitWork, fetchMySubmissions, SubType, Submission } from "@/lib/api";
import { supabaseReady } from "@/lib/supabase/client";
import { useI18n } from "@/lib/i18n";
import { PageHead } from "@/components/ui";

type F = { k: string; zh: string; en: string; ph?: string; kind?: "text" | "number" | "url" | "area" | "select" | "tags"; opts?: [string, string][]; req?: boolean };
const TYPES: { id: SubType; zh: string; en: string; fields: F[] }[] = [
  { id: "murder", zh: "劇本殺劇本", en: "Murder script", fields: [
    { k: "title", zh: "劇本名稱", en: "Title", req: true }, { k: "players", zh: "人數", en: "Players", ph: "6 或 4–6", req: true }, { k: "duration", zh: "時長（分鐘）", en: "Minutes", kind: "number", req: true },
    { k: "difficulty", zh: "難度", en: "Level", kind: "select", opts: [["1", "★ 新手"], ["2", "★★ 中等"], ["3", "★★★ 困難"]] },
    { k: "price", zh: "價格（0 = 免費）", en: "Price (0 = free)", kind: "number", req: true }, { k: "url", zh: "購買／取得連結", en: "Link", kind: "url", req: true }, { k: "tags", zh: "標籤（逗號分隔）", en: "Tags", kind: "tags", ph: "推理, 古風" }, { k: "desc", zh: "簡介", en: "Blurb", kind: "area" } ] },
  { id: "trpg", zh: "TRPG 劇本", en: "TRPG scenario", fields: [
    { k: "title", zh: "劇本名稱", en: "Title", req: true }, { k: "system", zh: "規則系統", en: "System", ph: "D&D 5e／克蘇魯…" }, { k: "players", zh: "人數", en: "Players", ph: "3–5", req: true }, { k: "duration", zh: "時長（分鐘）", en: "Minutes", kind: "number", req: true },
    { k: "difficulty", zh: "難度", en: "Level", kind: "select", opts: [["1", "★ 新手"], ["2", "★★ 中等"], ["3", "★★★ 困難"]] },
    { k: "price", zh: "價格（0 = 免費）", en: "Price (0 = free)", kind: "number", req: true }, { k: "url", zh: "購買／取得連結", en: "Link", kind: "url", req: true }, { k: "tags", zh: "標籤（逗號分隔）", en: "Tags", kind: "tags" }, { k: "desc", zh: "簡介", en: "Blurb", kind: "area" } ] },
  { id: "pnp", zh: "PnP 設計", en: "PnP design", fields: [
    { k: "title", zh: "名稱", en: "Title", req: true }, { k: "kind", zh: "類型", en: "Type", kind: "select", opts: [["whole", "整款桌遊"], ["expansion", "擴充用"]] }, { k: "game", zh: "對應桌遊（擴充用）", en: "Base game" },
    { k: "difficulty", zh: "製作難度", en: "Difficulty", kind: "select", opts: [["1", "1 簡單"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5 困難"]] },
    { k: "url", zh: "下載連結（雲端／BGG／itch.io）", en: "Download link", kind: "url", req: true }, { k: "tags", zh: "標籤", en: "Tags", kind: "tags" }, { k: "desc", zh: "簡介", en: "Blurb", kind: "area" } ] },
  { id: "gear", zh: "配件", en: "Gear", fields: [
    { k: "title", zh: "商品名稱", en: "Name", req: true }, { k: "kind", zh: "分類", en: "Category", kind: "select", opts: [["3D 列印", "3D 列印"], ["收納", "收納"], ["棋子配件", "棋子配件"], ["牌套", "牌套"], ["桌墊", "桌墊"]] },
    { k: "price", zh: "價格 NT$", en: "Price", kind: "number", req: true }, { k: "vendor", zh: "賣家／工作室", en: "Seller", req: true }, { k: "url", zh: "購買連結", en: "Buy link", kind: "url", req: true }, { k: "game", zh: "相關桌遊（選填）", en: "Related game" } ] },
  { id: "game", zh: "桌遊資訊", en: "Board game", fields: [
    { k: "title", zh: "桌遊名稱", en: "Name", req: true }, { k: "players", zh: "人數", en: "Players", ph: "2–4", req: true }, { k: "duration", zh: "時間（分鐘）", en: "Minutes", kind: "number", req: true },
    { k: "buy", zh: "購買連結", en: "Buy link", kind: "url" }, { k: "video", zh: "介紹影片連結", en: "Intro video", kind: "url" }, { k: "tags", zh: "標籤", en: "Tags", kind: "tags", ph: "策略, 家庭" }, { k: "desc", zh: "簡介", en: "Blurb", kind: "area", req: true } ] },
];
const inp = "w-full rounded-xl border border-line bg-transparent px-4 py-2.5 outline-none focus:border-gold";
const stat: Record<string, [string, string]> = { pending: ["審核中", "bg-line"], approved: ["已上架", "bg-[#3FA7A0] text-ink"], rejected: ["未通過", "bg-[#E8564A] text-white"] };

function Create() {
  const { lang } = useI18n(); const zh = lang === "zh";
  const sp = useSearchParams(); const [type, setType] = useState<SubType>(((sp.get("type") as SubType) || "murder"));
  const t = TYPES.find((x) => x.id === type)!;
  const [v, setV] = useState<Record<string, string>>({}); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  const [mine, setMine] = useState<Submission[]>([]); const [admin, setAdmin] = useState(false);
  const load = () => supabaseReady && fetchMySubmissions().then((d) => d && setMine(d));
  useEffect(() => { load(); if (supabaseReady) fetchIsAdmin().then(setAdmin); }, []);
  useEffect(() => { setV({}); setMsg(""); }, [type]);
  const submit = async () => {
    for (const f of t.fields) if (f.req && !(v[f.k] ?? "").trim()) return setMsg((zh ? "請填寫：" : "Required: ") + (zh ? f.zh : f.en));
    for (const f of t.fields) if (f.kind === "url" && v[f.k] && !/^https?:\/\//i.test(v[f.k])) return setMsg(zh ? "連結需以 http:// 或 https:// 開頭" : "Link must start with http(s)://");
    if (!supabaseReady) return setMsg(zh ? "預覽模式：後端連線後才會送出" : "Preview only");
    const { title, ...rest } = v; const data: Record<string, any> = { ...rest };
    t.fields.forEach((f) => { if (f.kind === "tags") data[f.k] = (v[f.k] ?? "").split(/[,，、]/).map((x) => x.trim()).filter(Boolean); if (f.kind === "number") data[f.k] = +(v[f.k] ?? 0); });
    setBusy(true); const ok = await submitWork(type, title.trim(), data); setBusy(false);
    if (ok) { setV({}); setMsg(zh ? "✓ 已送出，審核通過後會出現在對應頁面" : "✓ Submitted — it will appear after review"); load(); } else setMsg(zh ? "送出失敗（請確認已登入、資料表已建立）" : "Failed");
  };
  return (
    <>
      <PageHead title={zh ? "創作者投稿" : "Submit your work"} sub={zh ? "分享劇本、PnP、配件或桌遊資訊。檔案不存放本站，請提供外部連結；審核通過後上架。" : "Share scripts, PnP, gear or games. Link to external sites; published after review."} />
      <div className="mx-auto max-w-2xl px-4 sm:px-5">
        {admin && <Link href="/admin" className="chip on mb-4 !inline-flex">🛡 {zh ? "前往審核管理" : "Review queue"}</Link>}
        <div className="mb-5 flex gap-2 overflow-x-auto" data-noswipe>{TYPES.map((x) => <button key={x.id} className={`chip whitespace-nowrap ${type === x.id ? "on" : ""}`} onClick={() => setType(x.id)}>{zh ? x.zh : x.en}</button>)}</div>
        <div className="card space-y-4 p-5">
          {t.fields.map((f) => (
            <label key={f.k} className="block text-sm"><span className="mb-1 block text-muted">{zh ? f.zh : f.en}{f.req && <b className="text-gold"> *</b>}</span>
              {f.kind === "area" ? <textarea rows={3} value={v[f.k] ?? ""} onChange={(e) => setV({ ...v, [f.k]: e.target.value })} className={inp} />
                : f.kind === "select" ? <select value={v[f.k] ?? f.opts![0][0]} onChange={(e) => setV({ ...v, [f.k]: e.target.value })} className={inp}>{f.opts!.map(([o, l]) => <option key={o} value={o} className="text-black">{l}</option>)}</select>
                : <input type={f.kind === "number" ? "number" : f.kind === "url" ? "url" : "text"} inputMode={f.kind === "number" ? "numeric" : undefined} value={v[f.k] ?? ""} placeholder={f.ph} onChange={(e) => setV({ ...v, [f.k]: e.target.value })} className={inp} />}
            </label>))}
          <div className="flex flex-wrap items-center gap-3"><button disabled={busy} onClick={submit} className="btn btn-gold disabled:opacity-50">{busy ? "…" : zh ? "送出審核" : "Submit"}</button>{msg && <span className="text-sm text-gold">{msg}</span>}</div>
        </div>
        {!!mine.length && <div className="mt-8"><h2 className="display mb-3 text-2xl font-bold">{zh ? "我的投稿" : "My submissions"}</h2>
          <div className="space-y-2">{mine.map((m) => <div key={m.id} className="card flex items-center gap-3 p-3"><span className="min-w-0 flex-1 truncate font-bold">{m.title}</span><span className="text-xs text-muted">{TYPES.find((x) => x.id === m.type)?.[zh ? "zh" : "en"]}</span><span className={`rounded-full px-3 py-0.5 text-xs font-bold ${stat[m.status][1]}`}>{stat[m.status][0]}</span>{m.note && <span className="text-xs text-muted">{m.note}</span>}</div>)}</div></div>}
      </div>
    </>
  );
}
export default function Page() { return <Suspense><Create /></Suspense>; }
