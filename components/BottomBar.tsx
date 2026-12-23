"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n";
import { Meeple, Die, Bubble, Hourglass } from "./art";

const items: [string, string, string, () => JSX.Element][] = [
  ["/", "起點", "Start", () => <Meeple size={26} face={false} />],
  ["/games", "桌遊", "Games", () => <Die n={5} size={26} />],
  ["/forum", "社區", "Forum", () => <Bubble size={26} />],
  ["/groups", "揪團", "Meetups", () => <span className="flex -space-x-2"><Meeple size={20} face={false} color="#E8708A" /><Meeple size={20} face={false} color="#6C8CF0" /></span>],
  ["/table", "助手", "Helper", () => <Hourglass size={18} />],
];
export default function BottomBar() {
  const p = usePathname(); const { lang } = useI18n();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-[60] grid grid-cols-5 border-t border-line bg-bg/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden">
      {items.map(([h, zh, en, Icon]) => {
        const on = h === "/" ? p === "/" : p.startsWith(h) || (h === "/table" && (p.startsWith("/dice") || p.startsWith("/score") || p.startsWith("/voice")));
        return <Link key={h} href={h} aria-current={on ? "page" : undefined} className={`relative flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[11px] transition-colors hover:text-gold active:bg-line ${on ? "font-bold text-gold" : "text-muted"}`}>{on && <span className="absolute inset-x-5 top-0 h-1 rounded-b-full bg-gold" />}<span className={`grid h-7 place-items-center transition-transform ${on ? "-translate-y-0.5 scale-110" : "opacity-70"}`}><Icon /></span>{lang === "zh" ? zh : en}</Link>;
      })}
    </nav>
  );
}
