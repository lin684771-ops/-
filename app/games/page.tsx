"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { tags } from "@/lib/data";
import { useGames } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import { GameCard, PageHead } from "@/components/ui";

export default function Games() {
  const { t } = useI18n();
  const { games } = useGames();
  const [sel, setSel] = useState<string[]>([]);
  const list = games.filter((g) => sel.every((s) => g.tags.includes(s)));
  const toggle = (x: string) => setSel(sel.includes(x) ? sel.filter((y) => y !== x) : [...sel, x]);
  return (
    <>
      <PageHead title={t("nav.games")} />
      <div className="mx-auto max-w-7xl px-5">
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <span className="mr-2 text-sm text-muted">{t("filterTags")}</span>
          <button className={`chip ${!sel.length ? "on" : ""}`} onClick={() => setSel([])}>{t("all")}</button>
          {tags.map((x) => <button key={x} className={`chip ${sel.includes(x) ? "on" : ""}`} onClick={() => toggle(x)}>#{x}</button>)}
        </div>
        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>{list.map((g) => <motion.div layout key={g.id} initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .9 }}><GameCard g={g} /></motion.div>)}</AnimatePresence>
        </motion.div>
      </div>
    </>
  );
}
