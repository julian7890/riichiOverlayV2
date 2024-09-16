import CurrentPoints from "@/components/match/CurrentPoints";
import dbHandler from "@/lib/mongoose";
import prisma from "@/lib/prisma";

type params = {
  params: {
    id: string;
  };
};

export default async function CommentatorPage({ params }: params) {
  const matchData = await prisma.matches.findUnique({
    where: { id: params.id },
  });
  const teamsData = await prisma.teams.findMany({});
  teamsData.sort((a, b) => a.team.localeCompare(b.team));
  dbHandler();

  return (
    <div>
      <CurrentPoints matchData={matchData} teamsData={teamsData} />
    </div>
  );
}
