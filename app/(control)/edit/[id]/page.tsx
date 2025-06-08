import prisma from "@/lib/prisma";
import MatchEdit from "@/components/match/MatchEdit";
import SideTab from "@/components/match/SideTab";
import { getPlayerList } from "@/actions/getPlayerList";

type params = {
  params: {
    id: string;
  };
};

export default async function editPage({ params }: params) {
  const matchData = await prisma.matches.findUnique({
    where: { id: params.id },
  });

  const playerData = await getPlayerList();

  const teamsData = await prisma.teams.findMany({});
  teamsData.sort((a, b) => a.team.localeCompare(b.team));
  const termsData = await prisma.terms.findMany({});
  termsData.sort((a, b) => a.term.localeCompare(b.term));
  const finalsTeamData = await prisma.finals.findMany({});

  const resultsData = await prisma.results.findMany({});
  const finalsResultsData = await prisma.finalsResults.findMany({});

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

  for (let team of finalsTeamData) {
    const scoreArr = [];
    for (const match of finalsResultsData) {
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
        team.score = team.initial! + totalScore!;
        break;
      case "The Emperor Penguins":
        team.game = game;
        team.score = team.initial! + totalScore!;
        break;
      case "Destroyers":
        team.game = game;
        team.score = team.initial! + totalScore!;
        break;
      case "The Peregrine FalKANs":
        team.game = game;
        team.score = team.initial! + totalScore!;
        break;
      case "Brooklyn Sours":
        team.game = game;
        team.score = team.initial! + totalScore!;
        break;
      case "Team Yakumen":
        team.game = game;
        team.score = team.initial! + totalScore!;
        break;
      case "Opie Dopes":
        team.game = game;
        team.score = team.initial! + totalScore!;
        break;
      case "Queens Mahjong Triad":
        team.game = game;
        team.score = team.initial! + totalScore!;
        break;
      default:
        break;
    }
  }

  // const ranks = teamsData.sort((a: { score: number }, b: { score: number }) => {
  //   return b.score - a.score;
  // });

  // const topFourList = structuredClone(ranks.slice(0, 4));
  // topFourList.map(
  //   (team) => (team.initial = Math.round((team.score * 10) / 2) / 10)
  // );

  // console.log(topFourList);

  // await prisma.finals.createMany({ data: topFourList });

  return (
    <div className="w-full relative overflow-x-hidden">
      <SideTab termsData={termsData} matchId={params.id} />
      <MatchEdit
        teamsData={teamsData}
        matchData={matchData}
        termsData={termsData}
        resultsData={resultsData}
        finalsTeamData={finalsTeamData}
        playerData={playerData}
      />
    </div>
  );
}
