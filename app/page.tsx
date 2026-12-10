"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { useGames } from "@/lib/api";
import { navGroups } from "@/lib/nav";
import { GameCard, Reveal } from "@/components/ui";

const words = ["卡坦島", "Codenames", "劇本殺", "TRPG", "Wingspan", "Larp", "瘟疫危機", "Dixit"];

export default function Home() {
  const { t, L, lang } = useI18n();
  const { games } = useGames();
  return (
    <>
      <section className="relative mx-auto max-w-7xl overflow-hidden px-4 pb-12 pt-6 sm:px-5">
        <div className="blob -left-20 top-0 h-80 w-80 bg-dice" />
        <div className="blob right-0 top-40 h-96 w-96 bg-felt" style={{ animationDelay: "-5s" }} />
        <div className="blob bottom-0 left-1/3 h-64 w-64 bg-gold" style={{ animationDelay: "-9s", opacity: .25 }} />
        <div className="relative">
          <h1 className="display text-[22vw] font-bold md:text-[13rem]">
            {[t("hero.a"), t("hero.b")].map((w, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span className={`block ${i ? "text-gold" : ""}`} initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: .15 * i, ease: [.2, .8, .2, 1] }}>{w}</motion.span>
              </span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .8 }} className="mt-6 max-w-xl text-lg text-muted">{t("hero.sub")}</motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="mt-8 flex flex-wrap gap-3">
            <Link href="/games" className="btn btn-red">{t("hero.cta1")} →</Link>
            <Link href="/groups" className="btn">{t("hero.cta2")}</Link>
          </motion.div>
          <motion.div className="absolute right-4 top-4 hidden text-9xl md:block" animate={{ rotate: [0, 20, -10, 0], y: [0, -20, 0] }} transition={{ duration: 6, repeat: Infinity }}>🎲</motion.div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-line bg-gold py-4 text-ink">
        <div className="marquee display gap-10 text-4xl font-bold">
          {[...words, ...words].map((w, i) => <span key={i} className="mr-10 whitespace-nowrap">{w} ✦</span>)}
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-5 sm:pt-20">
        <Reveal><div className="mb-8 flex items-end justify-between"><h2 className="display text-3xl font-bold sm:text-5xl">{t("hot")}</h2><Link href="/games" className="underline">{t("more")}</Link></div></Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{games.slice(0, 3).map((g, i) => <Reveal key={g.id} delay={i * .06}><GameCard g={g} /></Reveal>)}</div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-5 sm:pt-28">
        <Reveal><div className="mb-6 flex items-end justify-between"><h2 className="display text-3xl font-bold sm:text-5xl">Index</h2><span className="text-sm text-muted">{lang === "zh" ? "全站分類" : "All sections"}</span></div></Reveal>
        <div className="border-t border-line">
          {navGroups.map((g, i) => (
            <Reveal key={g.id} delay={i * .04}>
              <Link href={g.items[0].href} className="group flex items-center gap-4 border-b border-line py-5 transition-all hover:bg-card hover:px-4 sm:gap-8">
                <span className="w-8 text-sm text-gold">{g.id}</span>
                <span className="display flex-1 text-3xl font-bold transition-transform group-hover:translate-x-2 sm:text-5xl">{L(g.title)}</span>
                <span className="hidden max-w-xs text-sm text-muted md:block">{L(g.blurb)}</span>
                <span className="text-2xl transition-transform group-hover:translate-x-1 group-hover:text-gold">↗</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
