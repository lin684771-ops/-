"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n";
const items: [string, string, string][] = [["/", "🏠", "nav.home"], ["/games", "🎲", "nav.games"], ["/forum", "💬", "nav.forum"], ["/groups", "🤝", "nav.groups"], ["/dice", "🧰", "nav.tools"]];
export default function BottomBar() {
  const p = usePathname(); const { t, lang } = useI18n();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-5 border-t border-line bg-bg/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden">
      {items.map(([h, i, k]) => {
        const on = h === "/" ? p === "/" : p.startsWith(h) || (h === "/dice" && (p.startsWith("/score") || p.startsWith("/voice")));
        return <Link key={h} href={h} className={`flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[11px] ${on ? "text-gold" : "text-muted"}`}>
          <span className="text-xl">{i}</span>{k === "nav.home" ? (lang === "zh" ? "首頁" : "Home") : t(k)}</Link>;
      })}
    </nav>
  );
}
