"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { navGroups } from "@/lib/nav";
import { useI18n } from "@/lib/i18n";

const colors = ["#F28C38", "#3FA7A0", "#6C8CF0", "#E8708A", "#F2C14E"];

export default function MapMenu({ path, onNavigate }: { path: string; onNavigate: () => void }) {
  const { L } = useI18n();
  return (
    <div className="mx-auto grid max-w-4xl gap-4 px-4 pb-6 pt-4 sm:grid-cols-2 sm:px-5">
      {navGroups.map((g, gi) => {
        const col = colors[gi];
        return (
          <motion.section key={g.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .05 + gi * .06 }} className="card p-4" style={{ borderColor: col }}>
            <h2 className="display text-2xl font-bold" style={{ color: col }}>{L(g.title)}</h2>
            <p className="mb-3 text-sm text-muted">{L(g.blurb)}</p>
            <div className="flex flex-wrap gap-2">{g.items.map((it) => (
              <Link key={it.href} href={it.href} onClick={onNavigate} className={`chip !px-3 !py-1.5 !text-sm ${path.startsWith(it.href) ? "on" : ""}`}>{L(it.label)}</Link>
            ))}</div>
          </motion.section>
        );
      })}
    </div>
  );
}
