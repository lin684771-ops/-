"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { groups as mock } from "@/lib/data";
import { useLive, fetchMeetups, toggleJoin } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import { PageHead, Reveal } from "@/components/ui";
import { Meeple } from "@/components/art";
export default function Groups() {
  const { t, L } = useI18n();
  const { data: groups, live, reload } = useLive<any[]>(fetchMeetups, mock);
  const [joined, setJoined] = useState<number[]>([]);
  return (
    <>
      <PageHead title={t("nav.groups")} />
      <div className="mx-auto max-w-4xl space-y-4 px-4 sm:px-5">
        {groups.map((g: any, i: number) => {
          const me = live ? !!g.mine : joined.includes(g.id); const n = live ? g.joined : g.joined + (me ? 1 : 0);
          return (
            <Reveal key={g.id} delay={i * .06}>
              <div className="card flex flex-wrap items-center gap-4 p-4 sm:gap-5 sm:p-6">
                <div className="display grid h-20 w-20 place-items-center rounded-2xl bg-dice text-3xl font-bold text-white">{g.when.slice(3, 5)}<small className="text-xs">/{g.when.slice(0, 2)}</small></div>
                <div className="min-w-[200px] flex-1"><h3 className="display text-3xl font-bold">{L(g.game)}</h3><p className="text-muted">📍 {L(g.place)} · 🕒 {g.when.slice(6)} · {t("host")}：{g.host}</p>
                  <div className="mt-2 flex gap-1">{Array.from({ length: g.seats }).map((_, k) => <motion.span key={k} animate={{ scale: k === n - 1 && me ? [1, 1.5, 1] : 1, y: k === n - 1 && me ? [0, -8, 0] : 0 }}><Meeple size={26} face={false} color={k < n ? "#F2C14E" : "rgba(143,166,201,.3)"} /></motion.span>)}</div></div>
                <button onClick={() => live ? toggleJoin(g.id, me).then(reload) : setJoined(me ? joined.filter((x) => x !== g.id) : [...joined, g.id])} className={`btn ${me ? "btn-gold" : "btn-red"}`}>{me ? `✓ ${t("joined")}` : t("join")}</button>
              </div>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}
