"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { navGroups } from "@/lib/nav";
import { Meeple } from "./art";
import SearchPalette from "./SearchPalette";

export default function Nav() {
  const { t, L, lang, setLang } = useI18n();
  const [search, setSearch] = useState(false);
  const [menu, setMenu] = useState(false);
  const [light, setLight] = useState(false);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setSearch(true); } if (e.key === "Escape") setMenu(false); };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, []);
  useEffect(() => { document.documentElement.dataset.theme = light ? "light" : "dark"; }, [light]);
  useEffect(() => { document.body.style.overflow = menu ? "hidden" : ""; }, [menu]);
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[70] h-16 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-7xl items-center gap-2 px-4 sm:px-5">
          <Link href="/" onClick={() => setMenu(false)} className="display flex items-center gap-2 whitespace-nowrap text-lg font-bold sm:text-xl">
            <motion.span whileHover={{ rotate: [0, -12, 12, 0], y: -3 }} className="grid h-9 w-9 place-items-center"><Meeple size={34} /></motion.span>{t("brand")}
          </Link>
          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            <button onClick={() => setSearch(true)} className="flex h-10 items-center gap-2 rounded-full border border-line px-3 text-sm text-muted hover:border-gold" aria-label="search">🔍<span className="hidden md:inline">{t("search").slice(0, 8)}…</span><kbd className="hidden rounded bg-line px-1.5 text-xs md:inline">⌘K</kbd></button>
            <button onClick={() => setLang(lang === "zh" ? "en" : "zh")} className="chip">{lang === "zh" ? "EN" : "中"}</button>
            <button onClick={() => setLight(!light)} className="chip" aria-label="theme">{light ? "🌙" : "☀️"}</button>
            <Link href="/login" onClick={() => setMenu(false)} className="btn btn-gold !py-2 text-sm whitespace-nowrap max-sm:!hidden">{t("nav.login")}</Link>
            <button onClick={() => setMenu(!menu)} className="flex h-10 items-center gap-2 rounded-full bg-fg px-4 text-sm font-bold text-bg" aria-expanded={menu}>
              <span className="relative block h-3 w-5"><span className={`absolute left-0 h-0.5 w-5 bg-bg transition-all ${menu ? "top-1.5 rotate-45" : "top-0"}`} /><span className={`absolute left-0 h-0.5 w-5 bg-bg transition-all ${menu ? "top-1.5 -rotate-45" : "top-3"}`} /></span>
              <span className="hidden sm:inline">{menu ? (lang === "zh" ? "收起" : "Close") : (lang === "zh" ? "地圖" : "Map")}</span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menu && (
          <motion.div initial={{ clipPath: "circle(0% at 95% 4%)" }} animate={{ clipPath: "circle(150% at 95% 4%)" }} exit={{ clipPath: "circle(0% at 95% 4%)" }} transition={{ duration: .6, ease: [.7, 0, .2, 1] }}
            className="fixed inset-0 z-[65] overflow-y-auto bg-bg pt-20">
            <div className="mx-auto grid max-w-7xl gap-x-10 px-4 pb-24 sm:px-5 md:grid-cols-2">
              {navGroups.map((g, gi) => (
                <motion.section key={g.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25 + gi * .06 }} className="border-t border-line py-5">
                  <div className="flex items-baseline gap-3"><span className="text-sm text-gold">{g.id}</span><h2 className="display text-4xl font-bold sm:text-5xl">{L(g.title)}</h2></div>
                  <p className="mb-3 mt-1 text-sm text-muted">{L(g.blurb)}</p>
                  <ul>{g.items.map((it) => (
                    <li key={it.href}><Link href={it.href} onClick={() => setMenu(false)} className="group flex items-center justify-between border-b border-line/50 py-3 text-lg transition-all hover:pl-3 hover:text-gold">{L(it.label)}<span className="translate-x-[-8px] opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100">→</span></Link></li>
                  ))}</ul>
                </motion.section>
              ))}
              <Link href="/login" onClick={() => setMenu(false)} className="btn btn-gold mt-6 justify-center sm:hidden">{t("nav.login")}</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <SearchPalette open={search} onClose={() => setSearch(false)} />
    </>
  );
}
