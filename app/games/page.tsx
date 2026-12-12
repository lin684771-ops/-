import type { Metadata } from "next";
import { getGames } from "@/lib/server";
import GamesView from "@/components/GamesView";

export const revalidate = 60;
export const metadata: Metadata = { title: "桌遊列表｜揪式桌遊", description: "桌遊資料庫：介紹、評分、標籤、購買與影片連結。" };

export default async function Page() {
  const { games, live } = await getGames();
  return <GamesView initial={games} live={live} />;
}
