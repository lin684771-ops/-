import type { Metadata } from "next";
import { getGames } from "@/lib/server";
import GameDetail from "@/components/GameDetail";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const { games } = await getGames();
  const g = games.find((x) => x.id === params.id);
  return g ? { title: `${g.name.zh} ${g.name.en}｜揪式桌遊`, description: g.desc.zh } : { title: "桌遊｜揪式桌遊" };
}

export default async function Page({ params }: { params: { id: string } }) {
  const { games, live } = await getGames();
  return <GameDetail id={params.id} initial={games} live={live} />;
}
