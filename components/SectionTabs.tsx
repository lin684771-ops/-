"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n";

const sets = {
  lib: [["/games", "桌遊", "Games"], ["/murder", "劇本殺", "Murder"], ["/trpg", "TRPG", "TRPG"], ["/new", "新作與募資", "New & Funding"], ["/pnp", "PnP", "PnP"], ["/gear", "配件", "Gear"], ["/favorites", "我的收藏", "Saved"]],
  find: [["/venues", "桌遊店", "Stores"], ["/hosts", "主持人預約", "Book a host"]],
} as const;
export default function SectionTabs({ set }: { set: keyof typeof sets }) {
  const p = usePathname(); const { lang } = useI18n();
  return (
    <div className="mx-auto mb-4 flex max-w-7xl gap-2 overflow-x-auto px-4 sm:px-5" data-noswipe>
      {sets[set].map(([h, zh, en]) => <Link key={h} href={h} aria-current={p === h ? "page" : undefined} className={`chip whitespace-nowrap ${p === h ? "on" : ""}`}>{lang === "zh" ? zh : en}</Link>)}
    </div>
  );
}
