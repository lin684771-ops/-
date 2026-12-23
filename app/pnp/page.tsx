"use client";
import Link from "next/link";
import { pnp as mock } from "@/lib/data";
import { useState } from "react";
import { useLive, fetchPnp, useApproved } from "@/lib/api";
import SectionTabs from "@/components/SectionTabs";
import { useI18n } from "@/lib/i18n";
import { PageHead, AddButton, Reveal, Tilt, DataNote } from "@/components/ui";

export default function Pnp() {
  const { L, lang } = useI18n();
  const { data: all, live, loading } = useLive<any[]>(fetchPnp, mock);
  const [type, setType] = useState("");
  const extra = useApproved("pnp").map((x) => ({ id: "s" + x.id, title: { zh: x.title, en: x.title }, game: String(x.data.game ?? ""), kind: { zh: x.data.kind === "whole" ? "整款桌遊" : "擴充", en: x.data.kind === "whole" ? "Full game" : "Expansion" }, difficulty: +x.data.difficulty || 2, tags: (x.data.tags ?? []) as string[], emoji: "✂️", color: "#6C8CF0", author: "投稿", type: x.data.kind ?? "expansion", url: String(x.data.url ?? "#") }));
  const data = [...extra, ...all].filter((d) => !type || (d.type ?? "expansion") === type);
  return (
    <>
      <PageHead title={lang === "zh" ? "PnP 擴充設計區" : "PnP Design Lab"} sub={lang === "zh" ? "下載列印、自製擴充、分享你的設計（Print & Play）" : "Download, print, and share your own expansions (Print & Play)"} note={<DataNote live={live} loading={loading} />} />
      <SectionTabs set="lib" />
      <AddButton href="/create?type=pnp" />
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <div className="mb-4 flex flex-wrap gap-2">{([["", "全部", "All"], ["whole", "整款桌遊", "Full games"], ["expansion", "擴充用", "Expansions"]] as const).map(([v, zt, en]) => <button key={v} className={`chip ${type === v ? "on" : ""}`} onClick={() => setType(v)}>{lang === "zh" ? zt : en}</button>)}</div>
        <div className="mb-6 rounded-2xl border border-dashed border-gold p-5 text-center"><b>✂️ {lang === "zh" ? "分享你的 PnP" : "Share your PnP"}</b><p className="mt-1 text-sm text-muted">{lang === "zh" ? "檔案不存放在本站：貼上雲端硬碟／BGG／itch.io 等外部連結即可（登入後開放，建置中）" : "Files stay off-site: share an external link (coming soon)."}</p></div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((d, i) => (
            <Reveal key={d.id} delay={i * .06}><Tilt><div className="card glow-border overflow-hidden">
              <div className="grid h-36 place-items-center text-6xl" style={{ background: `linear-gradient(135deg, ${d.color}, #0B1426)` }}>{d.emoji}</div>
              <div className="p-4"><h3 className="display text-xl font-bold">{L(d.title)}</h3>
                <p className="mt-1 text-sm text-muted">{L(d.kind)} · by {d.author} · {lang === "zh" ? "製作難度" : "Difficulty"} {"●".repeat(d.difficulty)}{"○".repeat(5 - d.difficulty)}</p>
                <div className="mt-2 flex flex-wrap gap-1">{d.tags.map((t: string) => <span key={t} className="chip">{t}</span>)}</div>
                <div className="mt-4 flex gap-2"><a href={d.url ?? "#"} target="_blank" rel="noopener noreferrer" className="btn btn-gold !px-4 !py-2 text-sm">⬇ {lang === "zh" ? "外部下載" : "Download ↗"}</a>{d.game && <Link href={`/games/${d.game}`} className="btn !px-4 !py-2 text-sm">{lang === "zh" ? "原遊戲" : "Base game"}</Link>}</div></div>
            </div></Tilt></Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
