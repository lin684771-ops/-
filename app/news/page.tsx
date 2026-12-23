"use client";
import { news as mock } from "@/lib/data";
import { useLive, fetchNews } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import { useState } from "react";
import { PageHead, Reveal, DataNote, TimeChips, TimeRange, inRange } from "@/components/ui";
export default function News() {
  const { t, L, tx } = useI18n();
  const { data: all, live, loading } = useLive(fetchNews, mock);
  const [range, setRange] = useState<TimeRange>("all"); const [tag, setTag] = useState("");
  const tags = [...new Set(all.map((n) => n.tag))];
  const news = all.filter((n) => inRange((n as any).ageDays, range) && (!tag || n.tag === tag));
  return (
    <>
      <PageHead title={t("nav.news")} note={<DataNote live={live} loading={loading} />} />
      <div className="mx-auto max-w-7xl space-y-3 px-5 pb-6"><TimeChips value={range} onChange={setRange} /><div className="flex flex-wrap gap-2"><button className={`chip ${!tag ? "on" : ""}`} onClick={() => setTag("")}>{tx("全部")}</button>{tags.map((x) => <button key={x} className={`chip ${tag === x ? "on" : ""}`} onClick={() => setTag(x)}>{tx(x)}</button>)}</div></div>
      <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-2">
        {news.map((n, i) => (
          <Reveal key={n.id} delay={i * .06} className={i === 0 ? "md:col-span-2" : ""}>
            <article className="card group overflow-hidden transition-transform hover:-translate-y-1">
              <div className={`${i === 0 ? "h-72" : "h-44"} transition-transform duration-700 group-hover:scale-105`} style={{ background: `linear-gradient(120deg, ${n.color}, #0B1426)` }} />
              <div className="p-6"><span className="chip">{tx(n.tag)}</span> <span className="ml-2 text-sm text-muted">{n.date}</span>
                <h2 className={`display mt-2 font-bold ${i === 0 ? "text-4xl" : "text-2xl"}`}>{L(n.title)}</h2></div>
            </article>
          </Reveal>
        ))}
      </div>
    </>
  );
}
