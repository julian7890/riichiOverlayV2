import MatchList from "@/components/match/MatchList";
import Schedule from "@/components/ui/Schedule";
import prisma from "@/lib/prisma";
import Link from "next/link";

export default async function HomePage() {
  const matches = await prisma.matches.findMany({});
  const matchList: any = [];
  matches.forEach((match) =>
    matchList.push(
      <Link href={`/edit/${match.id}`}>
        <div key={match.id} className="py-4 text-sm hover:bg-indigo-500">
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

  return (
    <div>
      <div className="flex justify-center w-full">
        <div className="flex justify-around w-1/2 p-4">
          <MatchList matchList={matchList} />
          <Schedule />
        </div>
      </div>
    </div>
  );
}
