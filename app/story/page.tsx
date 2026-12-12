"use client";
import { useState } from "react";
import { stories as mock } from "@/lib/data";
import { useLive, fetchStories } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import { PageHead, Reveal, Tilt, DataNote } from "@/components/ui";

const tabs = [["larp", "Larp"], ["murder", "劇本殺 Murder Mystery"], ["trpg", "TRPG"]] as const;
export default function Story() {
  const { L } = useI18n();
  const { data: stories, live, loading } = useLive<any>(fetchStories, mock);
  const [tab, setTab] = useState<(typeof tabs)[number][0]>("larp");
  return (
    <>
      <PageHead title="Larp / TRPG / 劇本殺" note={<DataNote live={live} loading={loading} />} />
      <div className="mx-auto max-w-7xl px-5">
        <div className="mb-8 flex flex-wrap gap-2">{tabs.map(([k, l]) => <button key={k} className={`chip ${tab === k ? "on" : ""}`} onClick={() => setTab(k)}>{l}</button>)}
          {tab === "trpg" && <button className="btn btn-gold ml-auto !py-2 text-sm">✍️ 創作者後台 Creator Studio</button>}</div>
        <div key={tab} className="grid gap-6 md:grid-cols-3">
          {stories[tab].map((s: any, i: number) => (
            <Reveal key={s.id} delay={i * .08}><Tilt><div className="card glow-border overflow-hidden">
              <div className="grid h-52 place-items-center text-8xl" style={{ background: `linear-gradient(135deg, ${s.color}, #0B1426)` }}>{s.emoji}</div>
              <div className="p-5"><h3 className="display text-2xl font-bold">{L(s.title)}</h3><p className="mt-1 text-sm text-muted">{L(s.meta)}</p></div>
            </div></Tilt></Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
