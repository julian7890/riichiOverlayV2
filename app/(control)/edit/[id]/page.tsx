import prisma from "@/lib/prisma";
import MatchEdit from "@/components/match/MatchEdit";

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
  const termsData = await prisma.terms.findMany({});
  return (
    <MatchEdit
      teamsData={teamsData}
      matchData={matchData}
      termsData={termsData}
    />
  );
}
