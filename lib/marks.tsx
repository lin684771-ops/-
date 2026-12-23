"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { supabase, supabaseReady } from "./supabase/client";
import { baseStats } from "./data";

export type Kind = "game" | "venue";
type Stat = { likes: number; favs: number; views: number };
type Local = { likes: string[]; favs: string[] };
const key = (k: Kind, id: string | number) => `${k}:${id}`;

const Ctx = createContext<{
  liked: (k: Kind, id: string | number) => boolean; faved: (k: Kind, id: string | number) => boolean;
  toggle: (m: "like" | "fav", k: Kind, id: string | number) => void;
  stat: (k: Kind, id: string | number) => Stat; favs: (k: Kind) => string[]; bump: (k: Kind, id: string | number) => void;
}>({ liked: () => false, faved: () => false, toggle: () => {}, stat: () => ({ likes: 0, favs: 0, views: 0 }), favs: () => [], bump: () => {} });

export function MarksProvider({ children }: { children: ReactNode }) {
  const [local, setLocal] = useState<Local>({ likes: [], favs: [] });
  const [remote, setRemote] = useState<Record<string, Stat> | null>(null);
  const [extra, setExtra] = useState<Record<string, Stat>>({});
  const [uid, setUid] = useState<string | null>(null);

  useEffect(() => { try { const s = localStorage.getItem("marks"); if (s) setLocal(JSON.parse(s)); } catch {} }, []);
  const save = (n: Local) => { setLocal(n); try { localStorage.setItem("marks", JSON.stringify(n)); } catch {} };

  useEffect(() => {
    if (!supabaseReady) return;
    supabase.auth.getUser().then(async ({ data }) => {
      setUid(data.user?.id ?? null);
      const st = await supabase.from("item_stats").select("*");
      if (!st.error && st.data) { const m: Record<string, Stat> = {}; st.data.forEach((x) => (m[key(x.kind, x.item_id)] = { likes: +x.likes, favs: +x.favs, views: +x.views })); setRemote(m); }
      if (data.user) {
        const mk = await supabase.from("item_marks").select("kind,item_id,mark");
        if (!mk.error && mk.data) setLocal((l) => { const n = { likes: [...new Set([...l.likes, ...mk.data.filter((x) => x.mark === "like").map((x) => key(x.kind, x.item_id))])], favs: [...new Set([...l.favs, ...mk.data.filter((x) => x.mark === "fav").map((x) => key(x.kind, x.item_id))])] }; try { localStorage.setItem("marks", JSON.stringify(n)); } catch {} return n; });
      }
    });
  }, []);

  const liked = useCallback((k: Kind, id: string | number) => local.likes.includes(key(k, id)), [local]);
  const faved = useCallback((k: Kind, id: string | number) => local.favs.includes(key(k, id)), [local]);
  const toggle = useCallback((m: "like" | "fav", k: Kind, id: string | number) => {
    const kk = key(k, id); const field = m === "like" ? "likes" : "favs"; const has = local[field].includes(kk);
    save({ ...local, [field]: has ? local[field].filter((x) => x !== kk) : [...local[field], kk] });
    setExtra((e) => { const cur = e[kk] ?? { likes: 0, favs: 0, views: 0 }; return { ...e, [kk]: { ...cur, [field]: cur[field] + (has ? -1 : 1) } }; });
    if (uid) { has ? supabase.from("item_marks").delete().match({ user_id: uid, kind: k, item_id: String(id), mark: m }).then(() => {}) : supabase.from("item_marks").insert({ kind: k, item_id: String(id), mark: m }).then(() => {}); }
  }, [local, uid]);
  const stat = useCallback((k: Kind, id: string | number): Stat => {
    const kk = key(k, id); const b = remote?.[kk] ?? (remote ? { likes: 0, favs: 0, views: 0 } : baseStats[kk] ?? { likes: 0, favs: 0, views: 0 }); const e = extra[kk];
    return e ? { likes: Math.max(0, b.likes + e.likes), favs: Math.max(0, b.favs + e.favs), views: b.views + e.views } : b;
  }, [remote, extra]);
  const bump = useCallback((k: Kind, id: string | number) => {
    const kk = key(k, id); try { if (sessionStorage.getItem("v:" + kk)) return; sessionStorage.setItem("v:" + kk, "1"); } catch {}
    setExtra((e) => { const cur = e[kk] ?? { likes: 0, favs: 0, views: 0 }; return { ...e, [kk]: { ...cur, views: cur.views + 1 } }; });
    if (supabaseReady) supabase.rpc("bump_view", { p_kind: k, p_item: String(id) }).then(() => {});
  }, []);
  const favs = useCallback((k: Kind) => local.favs.filter((x) => x.startsWith(k + ":")).map((x) => x.slice(k.length + 1)), [local]);
  const v = useMemo(() => ({ liked, faved, toggle, stat, favs, bump }), [liked, faved, toggle, stat, favs, bump]);
  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
}
export const useMarks = () => useContext(Ctx);
