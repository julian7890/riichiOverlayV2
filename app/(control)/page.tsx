import MatchList from "@/components/match/MatchList";
import PlayerList from "@/components/match/PlayerList";
import prisma from "@/lib/prisma";
import Link from "next/link";

export const revalidate = 0;

export default async function HomePage() {
  const matches = await prisma.matches.findMany({});
  const matchList: any = [];
  matches.forEach((match) =>
    matchList.push(
      <Link href={`/edit/${match.id}`}>
        <div key={match.id} className="py-4 pl-2 text-sm hover:bg-indigo-500">
          {match.timestamp.toLocaleDateString("en-US", {
            weekday: "short",
            month: "numeric",
            day: "2-digit",
            year: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      </Link>
    )
  );
  matchList.reverse();

  const playerData = await prisma.players.findMany({});
  playerData.sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div>
      <div className="flex justify-around sm:justify-center sm:gap-12 w-full p-4">
        <MatchList matchList={matchList} />
        <PlayerList playerData={playerData} />
      </div>
    </div>
  );
}
