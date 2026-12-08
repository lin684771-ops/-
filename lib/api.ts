"use client";
import { useEffect, useState } from "react";
import { supabase, supabaseReady } from "./supabase/client";
import { games as mock, Game } from "./data";

type Row = Record<string, any>;
export const toGame = (r: Row, tags: string[], rt?: Row): Game => ({
  id: r.id, name: { zh: r.name_zh, en: r.name_en }, desc: { zh: r.desc_zh ?? "", en: r.desc_en ?? "" },
  emoji: r.emoji ?? "🎲", color: r.color ?? "#8B5CF6", players: r.players ?? "", time: r.play_time ?? 0, tags,
  stats: { difficulty: r.stat_difficulty ?? 3, strategy: r.stat_strategy ?? 3, luck: r.stat_luck ?? 3, interaction: r.stat_interaction ?? 3, replay: r.stat_replay ?? 3 },
  rating: Number(rt?.rating ?? 0), votes: Number(rt?.votes ?? 0), buy: r.buy_url ?? "#", video: r.video_url ?? "#",
});

export async function fetchGames(): Promise<Game[] | null> {
  if (!supabaseReady) return null;
  const [g, t, r] = await Promise.all([
    supabase.from("games").select("*"), supabase.from("game_tags").select("*"), supabase.from("game_rating").select("*"),
  ]);
  if (g.error || !g.data?.length) return null;
  return g.data.map((x) => toGame(x, (t.data ?? []).filter((y) => y.game_id === x.id).map((y) => y.tag), (r.data ?? []).find((y) => y.game_id === x.id)));
}

export function useGames() {
  const [list, setList] = useState<Game[]>(mock);
  const [live, setLive] = useState(false);
  useEffect(() => { fetchGames().then((d) => { if (d) { setList(d); setLive(true); } }); }, []);
  return { games: list, live };
}

export type Cmt = { id: number; user: string; text: string; likes: number; liked: boolean; time: string };

export async function fetchComments(gameId: string): Promise<Cmt[] | null> {
  if (!supabaseReady) return null;
  const { data: u } = await supabase.auth.getUser();
  const c = await supabase.from("comments_ranked").select("*").eq("game_id", gameId);
  if (c.error) return null;
  const mine = u.user ? (await supabase.from("comment_likes").select("comment_id").eq("user_id", u.user.id)).data ?? [] : [];
  return (c.data ?? []).map((x) => ({ id: x.id, user: x.user_name, text: x.body, likes: Number(x.likes), liked: mine.some((m) => m.comment_id === x.id), time: new Date(x.created_at).toLocaleDateString() }));
}
export const needLogin = async () => { const { data } = await supabase.auth.getUser(); if (!data.user) { location.href = "/login"; return null; } return data.user; };
export async function postComment(gameId: string, body: string) { if (!(await needLogin())) return false; return !(await supabase.from("comments").insert({ game_id: gameId, body })).error; }
export async function toggleLike(id: number, liked: boolean) { const u = await needLogin(); if (!u) return; liked ? await supabase.from("comment_likes").delete().match({ comment_id: id, user_id: u.id }) : await supabase.from("comment_likes").insert({ comment_id: id }); }
export async function rateGame(gameId: string, stars: number) { if (!(await needLogin())) return; await supabase.from("ratings").upsert({ game_id: gameId, stars }); }

// ---------- generic loader ----------
export function useLive<T>(fetcher: () => Promise<T | null>, fallback: T) {
  const [data, setData] = useState<T>(fallback);
  const [live, setLive] = useState(false);
  const reload = () => fetcher().then((d) => { if (d) { setData(d); setLive(true); } });
  useEffect(() => { if (supabaseReady) reload(); }, []);
  return { data, live, reload };
}
const bi = (zh: string, en?: string) => ({ zh: zh ?? "", en: en || zh || "" });
const mmdd = (d: string) => { const x = new Date(d); return `${String(x.getMonth() + 1).padStart(2, "0")}/${String(x.getDate()).padStart(2, "0")}`; };

export const fetchNews = async () => {
  const r = await supabase.from("news").select("*").order("created_at", { ascending: false });
  if (r.error || !r.data?.length) return null;
  return r.data.map((x) => ({ id: x.id as number, tag: x.tag as string, title: bi(x.title_zh, x.title_en), date: mmdd(x.created_at), color: (x.color as string) ?? "#8B5CF6" }));
};
export const fetchPosts = async () => {
  const r = await supabase.from("posts").select("id,board,title,created_at,profiles(name)").order("created_at", { ascending: false });
  if (r.error || !r.data?.length) return null;
  return r.data.map((x: any) => ({ id: x.id as number, board: x.board as string, title: bi(x.title), user: (x.profiles?.name as string) ?? "?", replies: 0, likes: 0 }));
};
export async function createPost(board: string, title: string) { if (!(await needLogin())) return false; return !(await supabase.from("posts").insert({ board, title })).error; }
export const fetchFunds = async () => {
  const r = await supabase.from("fundings").select("*");
  if (r.error || !r.data?.length) return null;
  return r.data.map((x) => ({ id: x.id as number, name: bi(x.name_zh, x.name_en), emoji: (x.emoji as string) ?? "🎲", goal: x.goal as number, raised: x.raised as number, color: (x.color as string) ?? "#8B5CF6",
    days: Math.max(0, Math.ceil((new Date(x.ends_at).getTime() - Date.now()) / 86400000)) }));
};
export const fetchStories = async () => {
  const r = await supabase.from("stories").select("*");
  if (r.error || !r.data?.length) return null;
  const out: Record<string, any[]> = { larp: [], murder: [], trpg: [] };
  r.data.forEach((x) => out[x.kind]?.push({ id: x.id, title: bi(x.title_zh, x.title_en), meta: bi(x.meta_zh, x.meta_en), emoji: x.emoji ?? "🎭", color: x.color ?? "#8B5CF6" }));
  return out;
};
export const fetchMeetups = async () => {
  const { data: u } = await supabase.auth.getUser();
  const [m, mem] = await Promise.all([supabase.from("meetups").select("*, profiles(name)").order("starts_at"), supabase.from("meetup_members").select("*")]);
  if (m.error || !m.data?.length) return null;
  return m.data.map((x: any) => {
    const d = new Date(x.starts_at); const ms = (mem.data ?? []).filter((y) => y.meetup_id === x.id);
    return { id: x.id as number, game: bi(x.game), place: bi(x.place ?? ""), when: `${mmdd(x.starts_at)} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`,
      seats: x.seats as number, joined: ms.length, host: (x.profiles?.name as string) ?? "?", mine: !!u.user && ms.some((y) => y.user_id === u.user!.id) };
  });
};
export async function toggleJoin(id: number, mine: boolean) { const u = await needLogin(); if (!u) return; mine ? await supabase.from("meetup_members").delete().match({ meetup_id: id, user_id: u.id }) : await supabase.from("meetup_members").insert({ meetup_id: id }); }
export async function createMeetup(game: string, place: string, startsAt: string, seats: number) { if (!(await needLogin())) return false; return !(await supabase.from("meetups").insert({ game, place, starts_at: startsAt, seats })).error; }

// ---------- dice realtime ----------
export type Roll = { id: number; expr: string; total: number; user?: string };
export async function saveRoll(expr: string, total: number) { const { data } = await supabase.auth.getUser(); if (!data.user) return; await supabase.from("dice_rolls").insert({ room: "lobby", expr, total }); }
export const fetchRolls = async (): Promise<Roll[] | null> => {
  const r = await supabase.from("dice_rolls").select("id,expr,total,profiles(name)").eq("room", "lobby").order("id", { ascending: false }).limit(10);
  return r.error ? null : r.data.map((x: any) => ({ id: x.id, expr: x.expr, total: x.total, user: x.profiles?.name }));
};
export function subscribeRolls(cb: () => void) {
  const ch = supabase.channel("dice-lobby").on("postgres_changes", { event: "INSERT", schema: "public", table: "dice_rolls", filter: "room=eq.lobby" }, cb).subscribe();
  return () => { supabase.removeChannel(ch); };
}
