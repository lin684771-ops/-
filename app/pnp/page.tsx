"use client";
import Link from "next/link";
import { pnp as mock } from "@/lib/data";
import { useLive, fetchPnp } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import { PageHead, Reveal, Tilt, DataNote } from "@/components/ui";

export default function Pnp() {
  const { L, lang } = useI18n();
  const { data, live, loading } = useLive<any[]>(fetchPnp, mock);
  return (
    <>
      <PageHead title={lang === "zh" ? "PnP 擴充設計區" : "PnP Design Lab"} sub={lang === "zh" ? "下載列印、自製擴充、分享你的設計（Print & Play）" : "Download, print, and share your own expansions (Print & Play)"} note={<DataNote live={live} loading={loading} />} />
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <div className="mb-6 rounded-2xl border border-dashed border-gold p-5 text-center"><b>✂️ {lang === "zh" ? "上傳你的設計" : "Upload your design"}</b><p className="mt-1 text-sm text-muted">{lang === "zh" ? "登入後開放上傳 PDF／圖片（建置中）" : "Uploads open after login (coming soon)"}</p></div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((d, i) => (
            <Reveal key={d.id} delay={i * .06}><Tilt><div className="card glow-border overflow-hidden">
              <div className="grid h-36 place-items-center text-6xl" style={{ background: `linear-gradient(135deg, ${d.color}, #0B1426)` }}>{d.emoji}</div>
              <div className="p-4"><h3 className="display text-xl font-bold">{L(d.title)}</h3>
                <p className="mt-1 text-sm text-muted">{L(d.kind)} · by {d.author} · {lang === "zh" ? "製作難度" : "Difficulty"} {"●".repeat(d.difficulty)}{"○".repeat(5 - d.difficulty)}</p>
                <div className="mt-2 flex flex-wrap gap-1">{d.tags.map((t: string) => <span key={t} className="chip">{t}</span>)}</div>
                <div className="mt-4 flex gap-2"><button className="btn btn-gold !px-4 !py-2 text-sm">⬇ PDF</button><Link href={`/games/${d.game}`} className="btn !px-4 !py-2 text-sm">{lang === "zh" ? "原遊戲" : "Base game"}</Link></div></div>
            </div></Tilt></Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
