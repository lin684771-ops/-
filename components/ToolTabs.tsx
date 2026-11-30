"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const tabs: [string, string][] = [["/dice", "🎲 擲骰 Dice"], ["/score", "📊 計分 Score"], ["/voice", "🎙 語音 Voice"]];
export default function ToolTabs() {
  const p = usePathname();
  return <div className="mx-auto flex max-w-7xl gap-2 px-5 pb-6">{tabs.map(([h, l]) => <Link key={h} href={h} className={`chip ${p === h ? "on" : ""}`}>{l}</Link>)}</div>;
}
