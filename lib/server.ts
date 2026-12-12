import { createClient } from "@supabase/supabase-js";
import { games as mock, Game } from "./data";
import { toGame } from "./map";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const sb = () => (url && key && !key.includes("xxx") ? createClient(url, key, { auth: { persistSession: false } }) : null);

/** 伺服器端取桌遊資料（供 SEO / 首屏）；失敗時回傳範例資料 */
export async function getGames(): Promise<{ games: Game[]; live: boolean }> {
  const c = sb();
  if (!c) return { games: mock, live: false };
  try {
    const [g, t, r] = await Promise.all([c.from("games").select("*"), c.from("game_tags").select("*"), c.from("game_rating").select("*")]);
    if (g.error || !g.data?.length) return { games: mock, live: false };
    return { live: true, games: g.data.map((x) => toGame(x, (t.data ?? []).filter((y) => y.game_id === x.id).map((y) => y.tag), (r.data ?? []).find((y) => y.game_id === x.id))) };
  } catch { return { games: mock, live: false }; }
}
