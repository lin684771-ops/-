"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n";
const items: [string, string, string, string][] = [["/", "🏠", "起點", "Start"], ["/games", "🎲", "桌遊", "Games"], ["/forum", "💬", "社區", "Forum"], ["/groups", "🤝", "揪團", "Meetups"], ["/dice", "🧰", "工具", "Tools"]];
export default function BottomBar() {
  const p = usePathname(); const { lang } = useI18n();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-[60] grid grid-cols-5 border-t border-line bg-bg/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden">
      {items.map(([h, i, zh, en]) => {
        const on = h === "/" ? p === "/" : p.startsWith(h) || (h === "/dice" && (p.startsWith("/score") || p.startsWith("/voice")));
        return <Link key={h} href={h} className={`flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[11px] ${on ? "text-gold" : "text-muted"}`}><span className="text-xl">{i}</span>{lang === "zh" ? zh : en}</Link>;
      })}
    </nav>
  );
}
