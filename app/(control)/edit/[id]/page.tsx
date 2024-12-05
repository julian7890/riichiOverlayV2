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
  termsData.sort((a, b) => a.term.localeCompare(b.term));

  const resultsData = await prisma.results.findMany({});

  for (let team of teamsData) {
    const scoreArr = [];
    for (const match of resultsData) {
      switch (team.team) {
        case match.teamE:
          scoreArr.push(match.scoreE);
          break;
        case match.teamS:
          scoreArr.push(match.scoreS);
          break;
        case match.teamW:
          scoreArr.push(match.scoreW);
          break;
        case match.teamN:
          scoreArr.push(match.scoreN);
          break;
      }
    }

    const game = scoreArr.length;
    const totalScore = scoreArr.reduce(
      (cumulative, current) => Math.round((cumulative! + current!) * 10) / 10,
      0
    );

    switch (team.team) {
      case "Team Dora Neko":
        team.game = game;
        team.score = totalScore;
        break;
      case "The Emperor Penguins":
        team.game = game;
        team.score = totalScore;
        break;
      case "Destroyers":
        team.game = game;
        team.score = totalScore;
        break;
      case "The Peregrine FalKANs":
        team.game = game;
        team.score = totalScore;
        break;
      case "Brooklyn Sours":
        team.game = game;
        team.score = totalScore;
        break;
      case "Team Yakumen":
        team.game = game;
        team.score = totalScore;
        break;
      case "Opie Dopes":
        team.game = game;
        team.score = totalScore;
        break;
      case "Queens Mahjong Triad":
        team.game = game;
        team.score = totalScore;
        break;
      default:
        break;
    }
  }

  return (
    <div className="w-full relative overflow-x-hidden">
      <SideTab termsData={termsData} matchId={params.id} />
      <MatchEdit
        teamsData={teamsData}
        matchData={matchData}
        termsData={termsData}
        resultsData={resultsData}
      />
    </div>
  );
}
