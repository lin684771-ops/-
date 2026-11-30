"use client";
import { useState } from "react";
import { learn } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { PageHead, Reveal } from "@/components/ui";

function Flip({ f, b }: { f: string; b: string }) {
  const [on, setOn] = useState(false);
  return (
    <button onClick={() => setOn(!on)} className={`flip h-48 w-full ${on ? "on" : ""}`}>
      <div className="flip-in h-full w-full">
        <div className="flip-f card display text-3xl font-bold">{f}</div>
        <div className="flip-b bg-gold text-lg font-bold text-ink">{b}</div>
      </div>
    </button>
  );
}
export default function Learn() {
  const { t, L } = useI18n();
  return (
    <>
      <PageHead title={t("nav.learn")} />
      <div className="mx-auto max-w-7xl space-y-16 px-5">
        <section><h2 className="display mb-6 text-4xl font-bold">{t("learn.host")}</h2>
          <div className="grid gap-4 md:grid-cols-3">{learn.host.map((h, i) => (
            <Reveal key={i} delay={i * .08}><div className="card h-full p-6"><div className="display text-6xl text-gold">0{i + 1}</div><h3 className="mt-2 text-xl font-bold">{L(h.title)}</h3><p className="mt-2 text-muted">{L(h.items)}</p></div></Reveal>
          ))}</div></section>
        <section><h2 className="display mb-1 text-4xl font-bold">{t("learn.card")}</h2><p className="mb-6 text-sm text-muted">{t("flip")}</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{learn.cards.map((c, i) => <Reveal key={i} delay={i * .06}><Flip f={L(c.front)} b={L(c.back)} /></Reveal>)}</div></section>
      </div>
    </>
  );
}
