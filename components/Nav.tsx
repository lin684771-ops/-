"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import SearchPalette from "./SearchPalette";

const links = [
  ["/games", "nav.games"], ["/news", "nav.news"], ["/learn", "nav.learn"], ["/forum", "nav.forum"],
  ["/new", "nav.new"], ["/groups", "nav.groups"], ["/story", "nav.story"], ["/dice", "nav.tools"],
];
const more = [["/venues", "nav.venues"], ["/directory", "nav.dir"], ["/pnp", "nav.pnp"], ["/crowdfunding", "nav.fund"]];

export default function Nav() {
  const { t, lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [light, setLight] = useState(false);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen(true); } };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, []);
  useEffect(() => { document.documentElement.dataset.theme = light ? "light" : "dark"; }, [light]);
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-5">
          <Link href="/" className="display flex items-center gap-2 whitespace-nowrap text-lg font-bold sm:text-xl">
            <motion.span whileHover={{ rotate: 180 }} className="grid h-9 w-9 place-items-center rounded-lg bg-dice text-white">⚅</motion.span>
            {t("brand")}
          </Link>
          <nav className="ml-6 hidden gap-5 text-sm font-medium lg:flex">
            {links.map(([h, k]) => (
              <Link key={h} href={h} className="group relative py-1">
                {t(k)}<span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-gold transition-transform group-hover:scale-x-100" />
              </Link>
            ))}
            <div className="group relative">
              <button className="py-1">{t("nav.more")} ▾</button>
              <div className="invisible absolute left-0 top-full w-40 translate-y-2 rounded-xl border border-line bg-bg p-2 opacity-0 shadow-xl transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                {more.map(([h, k]) => <Link key={h} href={h} className="block rounded-lg px-3 py-2 hover:bg-line">{t(k)}</Link>)}
              </div>
            </div>
          </nav>
          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            <button onClick={() => setOpen(true)} className="hidden items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-muted hover:border-gold md:flex">
              🔍 {t("search").slice(0, 8)}… <kbd className="rounded bg-line px-1.5 text-xs">⌘K</kbd>
            </button>
            <button onClick={() => setOpen(true)} className="grid h-10 w-10 place-items-center md:hidden" aria-label="search">🔍</button>
            <button onClick={() => setLang(lang === "zh" ? "en" : "zh")} className="chip">{lang === "zh" ? "EN" : "中"}</button>
            <button onClick={() => setLight(!light)} className="chip" aria-label="theme">{light ? "🌙" : "☀️"}</button>
            <Link href="/login" className="btn btn-gold !py-2 text-sm whitespace-nowrap max-sm:!hidden">{t("nav.login")}</Link>
            <button className="grid h-10 w-10 place-items-center lg:hidden" onClick={() => setMenu(!menu)} aria-label="menu">☰</button>
          </div>
        </div>
        <AnimatePresence>
          {menu && (
            <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden lg:hidden">
              <div className="grid grid-cols-2 gap-3 px-5 pb-5">
                {[...links, ...more].map(([h, k]) => <Link key={h} href={h} onClick={() => setMenu(false)} className="card px-4 py-3">{t(k)}</Link>)}
                <Link href="/login" onClick={() => setMenu(false)} className="btn btn-gold justify-center">{t("nav.login")}</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <SearchPalette open={open} onClose={() => setOpen(false)} />
    </>
  );
}
