"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { navGroups } from "@/lib/nav";
import { usePathname } from "next/navigation";
import { Meeple, Flower, Hourglass, Magnifier } from "./art";
import { useDots } from "@/lib/notify";
import MapMenu from "./MapMenu";
import SearchPalette from "./SearchPalette";

export default function Nav() {
  const { t, L, lang, setLang } = useI18n();
  const [search, setSearch] = useState(false);
  const [menu, setMenu] = useState(false);
  const [light, setLight] = useState(false);
  const path = usePathname(); const dots = useDots();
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
          <nav className="ml-6 hidden items-center gap-1 lg:flex" aria-label="primary">
            {([["/", "起點", "Home"], ["/games", "資訊", "Info"], ["/forum", "社區", "Community"], ["/groups", "活動", "Events"], ["/venues", "找店找人", "Find"], ["/table", "桌遊助手", "Helper"]] as const).map(([h, zt, en]) => {
              const on = h === "/" ? path === "/" : h === "/games" ? /^\/(games|murder|trpg|new|pnp|gear|favorites)/.test(path) : h === "/venues" ? /^\/(venues|hosts|directory)/.test(path) : path.startsWith(h);
              return <Link key={h} href={h} aria-current={on ? "page" : undefined} className={`relative rounded-full px-4 py-2 text-sm font-bold transition-all hover:-translate-y-0.5 hover:bg-line hover:text-gold ${on ? "bg-gold text-ink hover:!bg-gold hover:!text-ink" : "text-muted"}`}>{lang === "zh" ? zt : en}{((h === "/forum" && dots.forum) || (h === "/groups" && dots.groups)) && <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-[#FF3B30]" />}{on && <motion.span layoutId="navdot" className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-gold" />}</Link>;
            })}
          </nav>
          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            {current && <span className="chip on !hidden !cursor-default whitespace-nowrap !px-2.5 !py-1 !text-xs max-lg:!inline-flex max-[420px]:!hidden">{L(current.title)}</span>}
            <button onClick={() => setSearch(true)} className="flex h-10 items-center gap-2 rounded-full border border-line px-3 text-sm text-muted hover:border-gold" aria-label="search"><Magnifier size={18} /><span className="hidden md:inline">{t("search").slice(0, 8)}…</span><kbd className="hidden rounded bg-line px-1.5 text-xs md:inline">⌘K</kbd></button>
            <button onClick={() => setLang(lang === "zh" ? "en" : "zh")} className="chip">{lang === "zh" ? "EN" : "中"}</button>
            <button onClick={() => setLight(!light)} className="chip max-sm:!hidden" aria-label="theme">{light ? "🌙" : "☀️"}</button>
            <Link href="/login" onClick={() => setMenu(false)} className="btn btn-gold !py-2 text-sm whitespace-nowrap max-sm:!hidden">{t("nav.login")}</Link>
            <button onClick={() => setMenu(!menu)} className="flex h-10 items-center gap-2 rounded-full bg-fg px-3 text-sm font-bold text-bg sm:px-4" aria-expanded={menu} aria-label={menu ? "close menu" : "menu"}>
              <span className="relative block h-3 w-5"><span className={`absolute left-0 h-0.5 w-5 bg-bg transition-all ${menu ? "top-1.5 rotate-45" : "top-0"}`} /><span className={`absolute left-0 h-0.5 w-5 bg-bg transition-all ${menu ? "top-1.5 -rotate-45" : "top-3"}`} /></span>
              <span className="hidden sm:inline">{menu ? (lang === "zh" ? "收起" : "Close") : (lang === "zh" ? "選單" : "Menu")}</span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menu && (
          <motion.div initial={{ clipPath: "circle(0% at 95% 4%)" }} animate={{ clipPath: "circle(150% at 95% 4%)" }} exit={{ clipPath: "circle(0% at 95% 4%)" }} transition={{ duration: .6, ease: [.7, 0, .2, 1] }}
            className="fixed inset-0 z-[65] overflow-y-auto bg-bg pt-20">
            <MapMenu path={path} onNavigate={() => setMenu(false)} />
            <div className="mx-auto mb-24 grid max-w-3xl grid-cols-2 gap-3 px-4 sm:hidden">
              <Link href="/login" onClick={() => setMenu(false)} className="btn btn-gold justify-center">{t("nav.login")}</Link>
              <button onClick={() => setLight(!light)} className="btn justify-center">{light ? "🌙" : "☀️"} {lang === "zh" ? "日夜" : "Theme"}</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <SearchPalette open={search} onClose={() => setSearch(false)} />
    </>
  );
}
