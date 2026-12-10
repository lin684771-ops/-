"use client";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { useGames } from "@/lib/api";
import { GameCard, Reveal } from "@/components/ui";
import Board from "@/components/Board";

export default function Home() {
  const { t, lang } = useI18n();
  const { games } = useGames();
  return (
    <>
      <section className="px-4 pb-6 pt-4 sm:px-5">
        <p className="mb-4 text-center text-sm text-muted">{lang === "zh" ? "你是一隻小小的 meeple，眼前是一整張巨大的桌遊世界。擲骰，開始走吧。" : "You are a tiny meeple on a giant tabletop. Roll the dice and start walking."}</p>
        <Board />
      </section>
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-5 sm:pt-20">
        <Reveal><div className="mb-8 flex items-end justify-between"><h2 className="display text-3xl font-bold sm:text-5xl">{t("hot")}</h2><Link href="/games" className="underline">{t("more")}</Link></div></Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{games.slice(0, 3).map((g, i) => <Reveal key={g.id} delay={i * .06}><GameCard g={g} /></Reveal>)}</div>
      </section>
    </>
  );
}
