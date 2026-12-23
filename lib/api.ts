"use client";

import { useEffect, useState } from "react";
import { supabase, supabaseReady } from "./supabase/client";
import { games as mock, Game } from "./data";

import { toGame, Row } from "./map";
export { toGame };
export async function fetchGames(): Promise<Game[] | null> {
  if (!supabaseReady) return null;
  const [g, t, r] = await Promise.all([
    supabase.from("games").select("*"), supabase.from("game_tags").select("*"), supabase.from("game_rating").select("*"),
  ]);
  if (g.error || !g.data?.length) return null;
  return g.data.map((x) => toGame(x, (t.data ?? []).filter((y) => y.game_id === x.id).map((y) => y.tag), (r.data ?? []).find((y) => y.game_id === x.id)));
}

export function useGames(initial?: Game[]) {
  const [list, setList] = useState<Game[]>(initial ?? mock);
  const [live, setLive] = useState(!!initial);
  const [loading, setLoading] = useState(!initial);
  useEffect(() => { fetchGames().then((d) => { if (d) { setList(d); setLive(true); } }).finally(() => setLoading(false)); }, []);
  return { games: list, live, loading };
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
export const needLogin = async () => { const { data } = await supabase.auth.getUser(); if (!data.user) { location.href = "/login?next=" + encodeURIComponent(location.pathname); return null; } return data.user; };
export async function postComment(gameId: string, body: string) { if (!(await needLogin())) return false; return !(await supabase.from("comments").insert({ game_id: gameId, body })).error; }
export async function toggleLike(id: number, liked: boolean) { const u = await needLogin(); if (!u) return; liked ? await supabase.from("comment_likes").delete().match({ comment_id: id, user_id: u.id }) : await supabase.from("comment_likes").insert({ comment_id: id }); }
export async function rateGame(gameId: string, stars: number) { if (!(await needLogin())) return; await supabase.from("ratings").upsert({ game_id: gameId, stars }); }

// ---------- generic loader ----------
export function useLive<T>(fetcher: () => Promise<T | null>, fallback: T) {
  const [data, setData] = useState<T>(fallback);
  const [live, setLive] = useState(false);
  const [loading, setLoading] = useState(supabaseReady);
  const reload = () => fetcher().then((d) => { if (d) { setData(d); setLive(true); } }).finally(() => setLoading(false));
  useEffect(() => { if (supabaseReady) reload(); }, []);
  return { data, live, loading, reload };
}
const bi = (zh: string, en?: string) => ({ zh: zh ?? "", en: en || zh || "" });
const mmdd = (d: string) => { const x = new Date(d); return `${String(x.getMonth() + 1).padStart(2, "0")}/${String(x.getDate()).padStart(2, "0")}`; };

const age = (t: string) => Math.max(0, Math.floor((Date.now() - new Date(t).getTime()) / 86400000));
export const fetchNews = async () => {
  const r = await supabase.from("news").select("*").order("created_at", { ascending: false });
  if (r.error || !r.data?.length) return null;
  return r.data.map((x) => ({ id: x.id as number, tag: x.tag as string, title: bi(x.title_zh, x.title_en), date: mmdd(x.created_at), ageDays: age(x.created_at), color: (x.color as string) ?? "#8B5CF6" }));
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
    days: Math.max(0, Math.ceil((new Date(x.ends_at).getTime() - Date.now()) / 86400000)), ageDays: x.created_at ? age(x.created_at) : 0 }));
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
      startsAt: x.starts_at as string, kind: (x.kind as string) ?? "桌遊", region: (x.region as string) ?? "", seats: x.seats as number, joined: ms.length, host: (x.profiles?.name as string) ?? "?", mine: !!u.user && ms.some((y) => y.user_id === u.user!.id) };
  });
};
export async function toggleJoin(id: number, mine: boolean) { const u = await needLogin(); if (!u) return; mine ? await supabase.from("meetup_members").delete().match({ meetup_id: id, user_id: u.id }) : await supabase.from("meetup_members").insert({ meetup_id: id }); }
export async function createMeetup(game: string, place: string, startsAt: string, seats: number, kind = "桌遊", region = "") { if (!(await needLogin())) return false; return !(await supabase.from("meetups").insert({ game, place, starts_at: startsAt, seats, kind, region })).error; }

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

// ---------- venues ----------
export const fetchVenues = async () => {
  const [v, r] = await Promise.all([supabase.from("venues").select("*"), supabase.from("venue_rating").select("*")]);
  if (v.error || !v.data?.length) return null;
  return v.data.map((x) => { const rt = (r.data ?? []).find((y) => y.venue_id === x.id); return { id: x.id as number, name: bi(x.name), city: x.city as string, address: bi(x.address ?? ""), tags: (x.tags ?? []) as string[], emoji: x.emoji as string, color: x.color as string, rating: Number(rt?.rating ?? 0), votes: Number(rt?.votes ?? 0) }; });
};
export async function reviewVenue(venueId: number, stars: number) { const u = await needLogin(); if (!u) return; await supabase.from("venue_reviews").upsert({ venue_id: venueId, user_id: u.id, stars }); }

// ---------- listings ----------
export const fetchListings = async () => {
  const r = await supabase.from("listings").select("*");
  if (r.error || !r.data?.length) return null;
  return r.data.map((x) => ({ id: x.id as number, kind: x.kind as string, name: bi(x.name_zh, x.name_en), city: (x.city ?? "") as string, tags: (x.tags ?? []) as string[], bio: bi(x.bio_zh ?? "", x.bio_en), emoji: x.emoji as string, color: x.color as string }));
};

// ---------- PnP / releases ----------
export const fetchPnp = async () => {
  const r = await supabase.from("pnp_designs").select("*, profiles(name)").order("created_at", { ascending: false });
  if (r.error || !r.data?.length) return null;
  return r.data.map((x: any) => ({ id: x.id as number, title: bi(x.title_zh, x.title_en), game: x.game_id as string, kind: bi(x.kind ?? ""), difficulty: x.difficulty as number, tags: (x.tags ?? []) as string[], emoji: x.emoji as string, color: x.color as string, author: (x.profiles?.name as string) ?? "—" }));
};
export const fetchReleases = async () => {
  const r = await supabase.from("releases").select("*").order("release_date");
  if (r.error || !r.data?.length) return null;
  return r.data.map((x) => ({ id: x.id as number, name: bi(x.name_zh, x.name_en), emoji: x.emoji as string, color: x.color as string, date: x.release_date as string, publisher: (x.publisher ?? "") as string, blurb: bi(x.blurb_zh ?? "", x.blurb_en) }));
};

// ---------- community ----------
export type Thread = { id: number; board: string; title: string; user: string; replies: number; likes: number; ageDays?: number };
export const fetchThreads = async (): Promise<Thread[] | null> => {
  const r = await supabase.from("posts_ranked").select("*").order("created_at", { ascending: false });
  if (r.error || !r.data?.length) return null;
  return r.data.map((x) => ({ id: x.id, board: x.board ?? "", title: x.title, user: x.user_name ?? "?", replies: Number(x.replies), likes: Number(x.likes), ageDays: age(x.created_at) }));
};
export const fetchReplies = async (postId: number) => {
  const r = await supabase.from("post_replies").select("id,body,profiles(name)").eq("post_id", postId).order("id");
  return r.error ? null : r.data.map((x: any) => ({ id: x.id as number, user: (x.profiles?.name as string) ?? "?", text: x.body as string }));
};
export async function postReply(postId: number, body: string) { if (!(await needLogin())) return false; return !(await supabase.from("post_replies").insert({ post_id: postId, body })).error; }
export async function likePost(postId: number) { const u = await needLogin(); if (!u) return; const d = await supabase.from("post_likes").delete().match({ post_id: postId, user_id: u.id }).select(); if (!d.data?.length) await supabase.from("post_likes").insert({ post_id: postId }); }

// ---------- meetup chat ----------
export type Msg = { id: number; user: string; text: string };
export const fetchMsgs = async (meetupId: number): Promise<Msg[] | null> => {
  const r = await supabase.from("meetup_messages").select("id,body,profiles(name)").eq("meetup_id", meetupId).order("id").limit(100);
  return r.error ? null : r.data.map((x: any) => ({ id: x.id, user: x.profiles?.name ?? "?", text: x.body }));
};
export async function sendMsg(meetupId: number, body: string) { if (!(await needLogin())) return false; return !(await supabase.from("meetup_messages").insert({ meetup_id: meetupId, body })).error; }
export function subscribeMsgs(meetupId: number, cb: () => void) {
  const ch = supabase.channel(`meetup-${meetupId}`).on("postgres_changes", { event: "INSERT", schema: "public", table: "meetup_messages", filter: `meetup_id=eq.${meetupId}` }, cb).subscribe();
  return () => { supabase.removeChannel(ch); };
}

// ---------- creator submissions ----------
export type SubType = "game" | "murder" | "trpg" | "pnp" | "gear";
export type Submission = { id: number; type: SubType; title: string; data: Record<string, any>; status: "pending" | "approved" | "rejected"; note?: string };
export async function submitWork(type: SubType, title: string, data: Record<string, any>) {
  if (!(await needLogin())) return false;
  return !(await supabase.from("submissions").insert({ type, title, data })).error;
}
export const fetchApproved = async (type: SubType): Promise<Submission[] | null> => {
  const r = await supabase.from("submissions").select("id,type,title,data,status").eq("type", type).eq("status", "approved").order("id", { ascending: false });
  return r.error ? null : (r.data as Submission[]);
};
export const fetchMySubmissions = async (): Promise<Submission[] | null> => {
  const { data: u } = await supabase.auth.getUser(); if (!u.user) return null;
  const r = await supabase.from("submissions").select("id,type,title,data,status,note").eq("user_id", u.user.id).order("id", { ascending: false });
  return r.error ? null : (r.data as Submission[]);
};
export function useApproved(type: SubType) {
  const [rows, setRows] = useState<Submission[]>([]);
  useEffect(() => { if (supabaseReady) fetchApproved(type).then((d) => d && setRows(d)); }, [type]);
  return rows;
}

// ---------- admin review ----------
export const fetchIsAdmin = async (): Promise<boolean> => {
  const { data: u } = await supabase.auth.getUser(); if (!u.user) return false;
  const r = await supabase.from("profiles").select("is_admin").eq("id", u.user.id).maybeSingle();
  return !r.error && !!r.data?.is_admin;
};
export type AdminRow = Submission & { author: string; created_at: string };
export const fetchAllSubmissions = async (): Promise<AdminRow[] | null> => {
  const r = await supabase.from("submissions").select("id,type,title,data,status,note,created_at,profiles(name)").order("id", { ascending: false });
  return r.error ? null : r.data.map((x: any) => ({ ...x, author: x.profiles?.name ?? "?" }));
};
export const reviewSubmission = async (id: number, status: "pending" | "approved" | "rejected", note?: string) =>
  !(await supabase.from("submissions").update({ status, note: note ?? null }).eq("id", id)).error;
