"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Game, tags } from "@/lib/data";
import { useGames } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import { GameCard, PageHead, DataNote, Empty, Skeleton } from "@/components/ui";

export default function GamesView({ initial, live: initialLive }: { initial: Game[]; live: boolean }) {
  const { t } = useI18n();
  const { games, live, loading } = useGames(initialLive ? initial : undefined);
  const [sel, setSel] = useState<string[]>([]);
  const list = games.filter((g) => sel.every((s) => g.tags.includes(s)));
  const toggle = (x: string) => setSel(sel.includes(x) ? sel.filter((y) => y !== x) : [...sel, x]);
  return (
    <>
      <PageHead title={t("nav.games")} note={<DataNote live={live || initialLive} loading={loading} />} />
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <span className="mr-2 text-sm text-muted">{t("filterTags")}</span>
          <button className={`chip ${!sel.length ? "on" : ""}`} onClick={() => setSel([])}>{t("all")}</button>
          {tags.map((x) => <button key={x} className={`chip ${sel.includes(x) ? "on" : ""}`} onClick={() => toggle(x)}>#{x}</button>)}
        </div>
        {loading && !games.length ? <Skeleton /> : !list.length ? <Empty /> : (
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>{list.map((g) => <motion.div layout key={g.id} initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .9 }}><GameCard g={g} /></motion.div>)}</AnimatePresence>
          </motion.div>
        )}
      </div>
    </>
  );
}
