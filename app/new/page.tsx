"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { releases as mockR, funds as mockF } from "@/lib/data";
import { useLive, fetchReleases, fetchFunds } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import { PageHead, Reveal, DataNote, AddButton } from "@/components/ui";
import { Hourglass } from "@/components/art";
import SectionTabs from "@/components/SectionTabs";

export default function New() {
  const { L, lang, t } = useI18n();
  const { data: rel, live, loading } = useLive<any[]>(fetchReleases, mockR);
  const { data: funds } = useLive<any[]>(fetchFunds, mockF);
  const days = (d: string) => Math.max(0, Math.ceil((new Date(d).getTime() - Date.now()) / 86400000));
  return (
    <>
      <PageHead title={lang === "zh" ? "新作與募資" : "New & Crowdfunding"} sub={lang === "zh" ? "即將發售的新桌遊與正在募資的作品" : "Upcoming releases and live campaigns"} note={<DataNote live={live} loading={loading} />} />
      <SectionTabs set="lib" />
      <AddButton href="/create?type=game" />
      <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-5">
        <section><h2 className="display mb-5 text-3xl font-bold">🆕 {lang === "zh" ? "即將發售" : "Coming soon"}</h2>
          <div className="space-y-3">{rel.map((r, i) => (
            <Reveal key={r.id} delay={i * .06}><div className="card flex flex-wrap items-center gap-4 p-4">
              <div className="grid h-16 w-16 place-items-center rounded-2xl text-3xl" style={{ background: `linear-gradient(135deg, ${r.color}, #0B1426)` }}>{r.emoji}</div>
              <div className="min-w-[180px] flex-1"><h3 className="display text-xl font-bold">{L(r.name)}</h3><p className="text-sm text-muted">{L(r.blurb)}</p><p className="mt-1 text-xs text-muted">{r.publisher}</p></div>
              <div className="flex flex-col items-end"><Hourglass size={22} /><div className="display text-3xl font-bold text-gold">{days(r.date)}</div><div className="text-xs text-muted">{lang === "zh" ? "天後發售" : "days to go"}</div></div>
            </div></Reveal>))}</div></section>
        <section><div className="mb-5 flex items-end justify-between"><h2 className="display text-3xl font-bold">🔥 {t("nav.fund")}</h2><Link href="/crowdfunding" className="underline">{t("more")}</Link></div>
          <div className="grid gap-4 md:grid-cols-3">{funds.map((f, i) => { const p = Math.round((f.raised / f.goal) * 100); return (
            <Reveal key={f.id} delay={i * .06}><div className="card p-5"><div className="text-5xl">{f.emoji}</div><h3 className="mt-2 text-xl font-bold">{L(f.name)}</h3>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-line"><motion.div className="h-full bg-gold" initial={{ width: 0 }} whileInView={{ width: `${Math.min(p, 100)}%` }} viewport={{ once: true }} transition={{ duration: 1.2 }} /></div>
              <div className="mt-2 text-sm text-muted">{p}% · {f.days} {t("daysLeft")}</div></div></Reveal>); })}</div></section>
      </div>
    </>
  );
}
