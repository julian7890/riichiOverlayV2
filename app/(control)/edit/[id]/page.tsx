import prisma from "@/lib/prisma";
import MatchEdit from "@/components/match/MatchEdit";
import SideTab from "@/components/match/SideTab";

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
    <div className="w-full relative overflow-x-hidden">
      <SideTab termsData={termsData} matchId={params.id} />
      <MatchEdit
        teamsData={teamsData}
        matchData={matchData}
        termsData={termsData}
      />
    </div>
  );
}
