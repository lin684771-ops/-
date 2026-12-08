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
