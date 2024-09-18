const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const resetTeams = async () => {
  const teams = await prisma.teams.findMany({});
  for (let team of teams) {
    const result = await prisma.teams.update({
      where: { id: team.id },
      data: {
        // game: 0,
        // score: 0,
        post: 0,
        // rank: 0,
        // newRank: 0,
        gain: 0,
      },
    });
    console.log(result);
  }
};

resetTeams();
