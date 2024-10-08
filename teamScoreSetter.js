const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const setScores = async () => {
  const teams = await prisma.teams.findMany({});
  const result = await prisma.results.findMany({});

  for (let team of teams) {
    const scoreArr = [];
    for (const match of result) {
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
      (cumulative, current) => Math.round((cumulative + current) * 10) / 10,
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

  const ranks = teams.sort((a, b) => {
    return b.score - a.score;
  });

  const standings = ranks.map((e) => e.score);

  for (let team of teams) {
    const result = await prisma.teams.update({
      where: { id: team.id },
      data: {
        game: team.game,
        score: team.score,
        post: team.score,
        rank: team.rank,
        newRank: team.rank,
        gain: 0,
      },
    });
    console.log(result);
  }
};

setScores();
