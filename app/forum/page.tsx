"use client";
import { posts as mock } from "@/lib/data";
import { useState } from "react";
import { useLive, fetchPosts, createPost } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import { PageHead, Reveal } from "@/components/ui";
export default function Forum() {
  const { t, L } = useI18n();
  const { data: posts, live, reload } = useLive(fetchPosts, mock);
  const [txt, setTxt] = useState("");
  const send = async () => { if (txt.trim() && (await createPost("新手討論", txt))) { setTxt(""); reload(); } };
  return (
    <>
      <PageHead title={t("nav.forum")} />
      <div className="mx-auto max-w-4xl space-y-3 px-4 sm:px-5">
        <div className="flex gap-2"><input value={txt} onChange={(e) => setTxt(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="發表新主題… / New topic…" className="card flex-1 bg-transparent px-5 py-3 outline-none focus:border-gold" /><button onClick={send} className="btn btn-gold">＋</button></div>
        {posts.map((p, i) => (
          <Reveal key={p.id} delay={i * .05}>
            <div className="card flex flex-wrap items-center gap-3 p-4 sm:gap-4 sm:p-5 transition-all hover:translate-x-2 hover:border-gold">
              <span className="chip on">{p.board}</span>
              <div className="flex-1"><h3 className="font-bold">{L(p.title)}</h3><span className="text-sm text-muted">{p.user}</span></div>
              <div className="text-right text-sm text-muted">💬 {p.replies}<br />❤️ {p.likes}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}
