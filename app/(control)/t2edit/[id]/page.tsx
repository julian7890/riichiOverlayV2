import prisma from "@/lib/prisma";
import T2Edit from "@/components/match/T2Edit";

type params = {
  params: {
    id: string;
  };
};

export default async function editPage({ params }: params) {
  const matchData = await prisma.matches.findUnique({
    where: { id: params.id },
  });
  const teamsData = await prisma.teams.findMany({});
  teamsData.sort((a, b) => a.team.localeCompare(b.team));
  return <T2Edit teamsData={teamsData} matchData={matchData} />;
}
