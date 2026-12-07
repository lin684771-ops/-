"use client";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { PageHead } from "@/components/ui";
import ToolTabs from "@/components/ToolTabs";

const init = [{ n: "主持人", host: true }, { n: "阿凱" }, { n: "Momo" }, { n: "小熊" }, { n: "Lily" }] as { n: string; host?: boolean }[];
export default function Voice() {
  const { t } = useI18n();
  const [muted, setMuted] = useState<number[]>([]);
  const [talk, setTalk] = useState(0);
  useEffect(() => { const id = setInterval(() => setTalk(Math.floor(Math.random() * init.length)), 1800); return () => clearInterval(id); }, []);
  return (
    <>
      <PageHead title={t("nav.tools")} sub="LiveKit 串接預留・目前為介面預覽 / LiveKit wiring pending — UI preview" />
      <ToolTabs />
      <div className="mx-auto max-w-4xl px-5">
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
          {init.map((p, i) => {
            const m = muted.includes(i); const sp = talk === i && !m;
            return (
              <div key={i} className="card flex flex-col items-center gap-3 p-6">
                <div className={`grid h-20 w-20 place-items-center rounded-full text-3xl font-bold text-ink ${sp ? "speaking" : ""}`} style={{ background: p.host ? "#E0A93B" : "#F4E9D3" }}>{p.n[0]}</div>
                <b>{p.n}</b>{p.host && <span className="chip on">{t("host")}</span>}
                {!p.host && <button className="chip" onClick={() => setMuted(m ? muted.filter((x) => x !== i) : [...muted, i])}>{m ? `🔇 ${t("unmute")}` : `🎙 ${t("mute")}`}</button>}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
