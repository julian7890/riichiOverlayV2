import prisma from "@/lib/prisma";
import Overlay from "@/components/overlay/Overlay";

type params = {
  params: {
    id: string;
  };
};

export default async function OverlayPage({ params }: params) {
  const matchData = await prisma.matches.findUnique({
    where: { id: params.id },
  });
  const teamsData = await prisma.teams.findMany({});
  teamsData.sort((a, b) => a.team.localeCompare(b.team));
  const finalsTeamsData = await prisma.finals.findMany({});

  return (
    <Overlay
      matchData={matchData}
      teamsData={teamsData}
      finalsTeamsData={finalsTeamsData}
    />
  );
}
