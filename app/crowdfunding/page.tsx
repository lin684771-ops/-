"use client";
import { motion } from "framer-motion";
import { funds as mock } from "@/lib/data";
import { useLive, fetchFunds } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import { useState } from "react";
import { PageHead, Reveal, Tilt, DataNote, TimeChips, TimeRange, inRange } from "@/components/ui";
import { Hourglass } from "@/components/art";
export default function Fund() {
  const { t, L } = useI18n();
  const { data: all, live, loading } = useLive(fetchFunds, mock);
  const [range, setRange] = useState<TimeRange>("all");
  const funds = all.filter((f) => inRange((f as any).ageDays, range));
  return (
    <>
      <PageHead title={t("nav.fund")} note={<DataNote live={live} loading={loading} />} />
      <div className="mx-auto max-w-7xl px-5 pb-6"><TimeChips value={range} onChange={setRange} /></div>
      <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-3">
        {funds.map((f, i) => {
          const p = Math.round((f.raised / f.goal) * 100);
          return (
            <Reveal key={f.id} delay={i * .08}>
              <Tilt><div className="card overflow-hidden">
                <div className="grid h-44 place-items-center text-7xl" style={{ background: `linear-gradient(135deg, ${f.color}, #0B1426)` }}>{f.emoji}</div>
                <div className="p-5"><h3 className="display text-2xl font-bold">{L(f.name)}</h3>
                  <div className="mt-4 h-3 overflow-hidden rounded-full bg-line"><motion.div className="h-full bg-gold" initial={{ width: 0 }} whileInView={{ width: `${Math.min(p, 100)}%` }} viewport={{ once: true }} transition={{ duration: 1.3 }} /></div>
                  <div className="mt-3 flex justify-between text-sm"><span className="font-bold text-gold">{p}%</span><span>{t("raised")} NT${f.raised.toLocaleString()}</span><span className="flex items-center gap-1 text-muted"><Hourglass size={14} />{f.days} {t("daysLeft")}</span></div>
                  <a href="#" className="btn btn-red mt-4 w-full justify-center">→</a></div>
              </div></Tilt>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}
