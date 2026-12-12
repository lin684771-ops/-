import { Game } from "./data";

export type Row = Record<string, any>;
export const toGame = (r: Row, tags: string[], rt?: Row): Game => ({
  id: r.id, name: { zh: r.name_zh, en: r.name_en }, desc: { zh: r.desc_zh ?? "", en: r.desc_en ?? "" },
  emoji: r.emoji ?? "🎲", color: r.color ?? "#8B5CF6", players: r.players ?? "", time: r.play_time ?? 0, tags,
  stats: { difficulty: r.stat_difficulty ?? 3, strategy: r.stat_strategy ?? 3, luck: r.stat_luck ?? 3, interaction: r.stat_interaction ?? 3, replay: r.stat_replay ?? 3 },
  rating: Number(rt?.rating ?? 0), votes: Number(rt?.votes ?? 0), buy: r.buy_url ?? "#", video: r.video_url ?? "#",
});

