"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { navGroups } from "@/lib/nav";
import { usePathname } from "next/navigation";
import { Meeple, Flower, Hourglass, Magnifier } from "./art";
import SearchPalette from "./SearchPalette";

export default function Nav() {
  const { t, L, lang, setLang } = useI18n();
  const [search, setSearch] = useState(false);
  const [menu, setMenu] = useState(false);
  const [light, setLight] = useState(false);
  const path = usePathname();
  const current = navGroups.find((g) => g.items.some((i) => path.startsWith(i.href)));
  const catColors = ["#F28C38", "#3FA7A0", "#6C8CF0", "#E8708A", "#F2C14E"];
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setSearch(true); } if (e.key === "Escape") setMenu(false); };
    const o = () => setSearch(true);
    window.addEventListener("keydown", k); window.addEventListener("open-search", o);
    return () => { window.removeEventListener("keydown", k); window.removeEventListener("open-search", o); };
  }, []);
  useEffect(() => { document.documentElement.dataset.theme = light ? "light" : "dark"; }, [light]);
  useEffect(() => { document.body.style.overflow = menu ? "hidden" : ""; }, [menu]);
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[70] h-16 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-7xl items-center gap-2 px-4 sm:px-5">
          <Link href="/" onClick={() => setMenu(false)} className="display flex items-center gap-1.5 whitespace-nowrap text-base font-bold min-[360px]:gap-2 min-[360px]:text-lg sm:text-xl">
            <motion.span whileHover={{ rotate: [0, -12, 12, 0], y: -3 }} className="grid h-9 w-9 place-items-center"><Meeple size={34} /></motion.span>{t("brand")}
          </Link>
          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            <button onClick={() => setSearch(true)} className="flex h-10 items-center gap-2 rounded-full border border-line px-3 text-sm text-muted hover:border-gold" aria-label="search"><Magnifier size={18} /><span className="hidden md:inline">{t("search").slice(0, 8)}…</span><kbd className="hidden rounded bg-line px-1.5 text-xs md:inline">⌘K</kbd></button>
            <button onClick={() => setLang(lang === "zh" ? "en" : "zh")} className="chip">{lang === "zh" ? "EN" : "中"}</button>
            <button onClick={() => setLight(!light)} className="chip max-sm:!hidden" aria-label="theme">{light ? "🌙" : "☀️"}</button>
            <Link href="/login" onClick={() => setMenu(false)} className="btn btn-gold !py-2 text-sm whitespace-nowrap max-sm:!hidden">{t("nav.login")}</Link>
            <button onClick={() => setMenu(!menu)} className="flex h-10 items-center gap-2 rounded-full bg-fg px-3 text-sm font-bold text-bg sm:px-4" aria-expanded={menu}>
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
            <div className="mx-auto max-w-3xl px-4 pb-28 sm:px-5">
              <p className="mb-6 text-center text-sm text-muted">{lang === "zh" ? "桌遊世界地圖・點一個島嶼出發" : "Tabletop world map · pick an island"}</p>
              <div className="relative">
                <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
                  <motion.path d="M25 10 C 25 18, 75 14, 75 30 S 25 34, 25 50 S 75 54, 75 70 S 25 74, 25 90" fill="none" stroke="#F2C14E" strokeWidth="3" strokeDasharray="1 7" strokeLinecap="round" vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 } as any} animate={{ pathLength: 1 } as any} transition={{ duration: 1.4, delay: .3 }} />
                </svg>
                <div className="relative flex flex-col gap-5">
                  {navGroups.map((g, gi) => {
                    const here = g.id === current?.id; const col = catColors[gi];
                    return (
                      <motion.section key={g.id} initial={{ opacity: 0, y: 40, scale: .92 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: .25 + gi * .09, type: "spring", stiffness: 180, damping: 18 }}
                        className={`card relative w-[86%] p-4 sm:w-[78%] sm:p-5 ${gi % 2 ? "ml-auto" : ""}`} style={{ borderColor: col, background: `${col}1f` }}>
                        {here && <div className="absolute -top-6 right-4"><Meeple size={40} color="#F28C38" /></div>}
                        <div className="flex items-baseline gap-3"><span className="display text-sm" style={{ color: col }}>{g.id}</span><h2 className="display text-3xl font-bold sm:text-4xl">{L(g.title)}</h2></div>
                        <p className="mb-3 mt-0.5 text-sm text-muted">{L(g.blurb)}</p>
                        <div className="flex flex-wrap gap-2">{g.items.map((it) => (
                          <Link key={it.href} href={it.href} onClick={() => setMenu(false)} className={`chip !px-3 !py-1.5 !text-sm ${path.startsWith(it.href) ? "on" : ""}`}>{L(it.label)}</Link>
                        ))}</div>
                      </motion.section>
                    );
                  })}
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .9 }} className="flex items-center justify-center gap-3 pt-2 text-sm text-muted"><Flower size={22} /><Hourglass size={18} /><Flower size={22} color="#F6E9D2" /></motion.div>
                </div>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-3 sm:hidden"><Link href="/login" onClick={() => setMenu(false)} className="btn btn-gold justify-center">{t("nav.login")}</Link><button onClick={() => setLight(!light)} className="btn justify-center">{light ? "🌙" : "☀️"} {lang === "zh" ? "日夜" : "Theme"}</button></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <SearchPalette open={search} onClose={() => setSearch(false)} />
    </>
  );
}
