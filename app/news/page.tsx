"use client";
import { news as mock } from "@/lib/data";
import { useLive, fetchNews } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import { PageHead, Reveal, DataNote } from "@/components/ui";
export default function News() {
  const { t, L } = useI18n();
  const { data: news, live, loading } = useLive(fetchNews, mock);
  return (
    <>
      <PageHead title={t("nav.news")} note={<DataNote live={live} loading={loading} />} />
      <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-2">
        {news.map((n, i) => (
          <Reveal key={n.id} delay={i * .06} className={i === 0 ? "md:col-span-2" : ""}>
            <article className="card group overflow-hidden transition-transform hover:-translate-y-1">
              <div className={`${i === 0 ? "h-72" : "h-44"} transition-transform duration-700 group-hover:scale-105`} style={{ background: `linear-gradient(120deg, ${n.color}, #0B1426)` }} />
              <div className="p-6"><span className="chip">{n.tag}</span> <span className="ml-2 text-sm text-muted">{n.date}</span>
                <h2 className={`display mt-2 font-bold ${i === 0 ? "text-4xl" : "text-2xl"}`}>{L(n.title)}</h2></div>
            </article>
          </Reveal>
        ))}
      </div>
    </>
  );
}
