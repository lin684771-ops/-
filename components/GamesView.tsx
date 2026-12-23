"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Game, tags } from "@/lib/data";
import { useGames } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import SectionTabs from "@/components/SectionTabs";
import { GameCard, PageHead, DataNote, Empty, Skeleton, SortChips, FilterPanel, Row, AddButton } from "@/components/ui";
import { useMarks } from "@/lib/marks";

export default function GamesView({ initial, live: initialLive }: { initial: Game[]; live: boolean }) {
  const { t, tx } = useI18n();
  const { games, live, loading } = useGames(initialLive ? initial : undefined);
  const [sel, setSel] = useState<string[]>([]);
  const [sort, setSort] = useState("default");
  const { stat } = useMarks();
  const list = games.filter((g) => sel.every((s) => g.tags.includes(s))).sort((a, b) => sort === "default" ? 0 : stat("game", b.id)[sort as "likes" | "favs" | "views"] - stat("game", a.id)[sort as "likes" | "favs" | "views"]);
  const toggle = (x: string) => setSel(sel.includes(x) ? sel.filter((y) => y !== x) : [...sel, x]);
  return (
    <>
      <PageHead title={t("nav.games")} note={<DataNote live={live || initialLive} loading={loading} />} />
      <SectionTabs set="lib" />
      <AddButton href="/create?type=game" />
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <FilterPanel count={sel.length + (sort !== "default" ? 1 : 0)}>
          <Row label={t("filterTags")}><button className={`chip ${!sel.length ? "on" : ""}`} onClick={() => setSel([])}>{t("all")}</button>
            {tags.map((x) => <button key={x} className={`chip ${sel.includes(x) ? "on" : ""}`} onClick={() => toggle(x)}>#{tx(x)}</button>)}</Row>
          <SortChips value={sort} onChange={setSort} />
        </FilterPanel>
        {loading && !games.length ? <Skeleton /> : !list.length ? <Empty /> : (
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>{list.map((g) => <motion.div layout key={g.id} initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .9 }}><GameCard g={g} /></motion.div>)}</AnimatePresence>
          </motion.div>
        )}
      </div>
    </>
  );
}
