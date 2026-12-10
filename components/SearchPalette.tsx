"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { comments, posts } from "@/lib/data";
import { useGames } from "@/lib/api";
import { useI18n } from "@/lib/i18n";

export default function SearchPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, L } = useI18n();
  const { games } = useGames();
  const [q, setQ] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  const router = useRouter();
  useEffect(() => { if (open) setTimeout(() => ref.current?.focus(), 50); else setQ(""); }, [open]);
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === "Escape" && onClose(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, [onClose]);

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return [];
    const m = (x: string) => x.toLowerCase().includes(s);
    return [
      ...games.filter((g) => m(g.name.zh) || m(g.name.en) || g.tags.some(m)).map((g) => ({ k: "🎲", type: "game", label: L(g.name), sub: L(g.desc), href: `/games/${g.id}` })),
      ...comments.filter((c) => m(c.text.zh) || m(c.text.en)).map((c) => ({ k: "💬", type: "comment", label: L(c.text), sub: c.user, href: "/games/catan" })),
      ...posts.filter((p) => m(p.title.zh) || m(p.title.en)).map((p) => ({ k: "📌", type: "post", label: L(p.title), sub: p.board, href: "/forum" })),
    ];
  }, [q, L, games]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[90] grid place-items-start bg-black/70 px-4 pt-[14vh] backdrop-blur-sm" onClick={onClose}>
          <motion.div initial={{ y: -30, scale: .95 }} animate={{ y: 0, scale: 1 }} exit={{ y: -20, opacity: 0 }} onClick={(e) => e.stopPropagation()} className="card mx-auto w-full max-w-2xl overflow-hidden !bg-ink text-cream shadow-2xl">
            <input ref={ref} value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("search")} className="w-full bg-transparent px-6 py-5 text-lg outline-none" />
            <div className="max-h-[50vh] overflow-auto border-t border-line">
              {q && results.length === 0 && <p className="p-6 text-muted">—</p>}
              {results.map((r, i) => (
                <motion.button key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * .03 }}
                  onClick={() => { router.push(r.href); onClose(); }} className="flex w-full items-center gap-3 px-6 py-3 text-left hover:bg-[#1B3A5C]">
                  <span>{r.k}</span><span className="flex-1 truncate"><b>{r.label}</b><span className="ml-2 text-sm text-muted">{r.sub}</span></span>
                  <span className="chip">{r.type}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
