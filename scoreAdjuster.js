const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const adjustScore = async () => {
  const results = await prisma.results.findMany({});
  const returnPoint = 35000;
  const startPoint = 30000;
  const splitTie = 'true';

  const calcScore = (team, result) => {
    const arr = [
      result.pointsE,
      result.pointsS,
      result.pointsW,
      result.pointsN,
    ];
    const adjustedArr = [];
    if (splitTie == "false") {
      for (let i = 0; i < arr.length; i++) {
        adjustedArr.push(arr[i] + 4 - i);
      }
    } else {
      for (let i = 0; i < arr.length; i++) {
        adjustedArr.push(arr[i]);
      }
    }
    const sort = adjustedArr.slice().sort((a, b) => {
      return b - a;
    });
    const rank = adjustedArr.map((p) => {
      return sort.indexOf(p) + 1;
    });

    const pointsConvert = (placement, points) => {
      let oka = Math.round(((returnPoint - startPoint) * 4) / 1000);
      if (splitTie == "false") {
        switch (placement) {
          case 1:
            return (
              Math.round(((points - returnPoint) / 1000 + 30 + oka) * 10) / 10
            );
          case 2:
            return Math.round(((points - returnPoint) / 1000 + 10) * 10) / 10;

          case 3:
            return Math.round(((points - returnPoint) / 1000 - 10) * 10) / 10;

          case 4:
            return Math.round(((points - returnPoint) / 1000 - 30) * 10) / 10;
        }
      } else {
        const frequencyArr = {};
        for (const frequencyIndex of rank) {
          frequencyArr[frequencyIndex] =
            (frequencyArr[frequencyIndex] || 0) + 1;
        }

        switch (placement) {
          case 1:
            let uma = 30;
            if (frequencyArr[1] == 2) {
              uma = (uma + 10) / 2;
              oka = oka / 2;
            } else if (frequencyArr[1] == 3) {
              uma = uma / 3;
              oka = oka / 3;
            } else if (frequencyArr[1] == 4) {
              uma = 0;
              oka = oka / 4;
            }
            return (
              Math.round(((points - returnPoint) / 1000 + uma + oka) * 10) / 10
            );
          case 2:
            let uma2 = 10;
            if (frequencyArr[2] == 2) {
              uma2 = (uma2 - 10) / 2;
            } else if (frequencyArr[2] == 3) {
              uma2 = (uma2 - 10 - 30) / 3;
            } else if (frequencyArr[2] == 4) {
              uma2 = 0;
            }
            return Math.round(((points - returnPoint) / 1000 + uma2) * 10) / 10;

          case 3:
            let uma3 = -10;
            if (frequencyArr[3] == 2) {
              uma3 = (uma3 - 30) / 2;
            }
            return Math.round(((points - returnPoint) / 1000 + uma3) * 10) / 10;

          case 4:
            return Math.round(((points - returnPoint) / 1000 - 30) * 10) / 10;
        }
      }
    };

    const finalScoreArr = [];
    for (let i = 0; i < arr.length; i++) {
      finalScoreArr.push(pointsConvert(rank[i], arr[i]));
    }

    switch (team) {
      case result.teamE:
        return finalScoreArr[0] - result.chombo[0] * 20 - result.late[0] * 20;
      case result.teamS:
        return finalScoreArr[1] - result.chombo[1] * 20 - result.late[1] * 20;
      case result.teamW:
        return finalScoreArr[2] - result.chombo[2] * 20 - result.late[2] * 20;
      case result.teamN:
        return finalScoreArr[3] - result.chombo[3] * 20 - result.late[3] * 20;
      default:
        return 0;
    }
  };

  for (let result of results) {
    const scoreE = calcScore(result.teamE, result);
    const scoreS = calcScore(result.teamS, result);
    const scoreW = calcScore(result.teamW, result);
    const scoreN = calcScore(result.teamN, result);

    const updateResult = await prisma.results.update({
      where: { id: result.id },
      data: { scoreE: scoreE, scoreS: scoreS, scoreW: scoreW, scoreN: scoreN },
    });
    console.log(updateResult);
  }
};

adjustScore();
