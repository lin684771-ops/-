"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { usePathname } from "next/navigation";
import { supabase, supabaseReady } from "./supabase/client";

type Dots = { forum: boolean; groups: boolean };
const Ctx = createContext<Dots>({ forum: false, groups: false });

/** 小紅點：只有「有人回覆我的貼文」「我的揪團有新訊息」「我的揪團 24 小時內開始」三種，且每區塊最多一個點、不顯示數字。 */
export function NotifyProvider({ children }: { children: ReactNode }) {
  const path = usePathname();
  const [rows, setRows] = useState<{ id: number; kind: string }[]>([]);
  const [soon, setSoon] = useState(false);
  const [uid, setUid] = useState<string | null>(null);
  const [demo, setDemo] = useState(false);

  const load = useCallback(async (id: string) => {
    const r = await supabase.from("notifications").select("id,kind").eq("user_id", id).eq("read", false);
    if (!r.error && r.data) setRows(r.data);
    const m = await supabase.from("meetup_members").select("meetups(starts_at)").eq("user_id", id);
    if (!m.error && m.data) setSoon(m.data.some((x: any) => { const t = new Date(x.meetups?.starts_at).getTime() - Date.now(); return t > 0 && t < 86400000; }));
  }, []);

  useEffect(() => {
    try { if (localStorage.getItem("demoDots")) setDemo(true); } catch {}
    if (!supabaseReady) return;
    let ch: ReturnType<typeof supabase.channel> | null = null;
    supabase.auth.getUser().then(({ data }) => {
      const id = data.user?.id ?? null; setUid(id); if (!id) return;
      load(id);
      ch = supabase.channel("notif-" + id).on("postgres_changes", { event: "INSERT", schema: "public", table: "notifications", filter: `user_id=eq.${id}` }, () => load(id)).subscribe();
    });
    return () => { ch && supabase.removeChannel(ch); };
  }, [load]);

  // 進入該區就視為已讀
  useEffect(() => {
    if (!uid) return;
    const kind = path.startsWith("/forum") ? "reply" : path.startsWith("/groups") ? "chat" : null;
    if (kind && rows.some((r) => r.kind === kind)) { supabase.from("notifications").update({ read: true }).eq("user_id", uid).eq("kind", kind).then(() => load(uid)); }
  }, [path, uid, rows, load]);

  const v = useMemo<Dots>(() => ({ forum: demo || rows.some((r) => r.kind === "reply"), groups: demo || rows.some((r) => r.kind === "chat") || soon }), [rows, soon, demo]);
  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
}
export const useDots = () => useContext(Ctx);
