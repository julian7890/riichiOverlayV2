import classes from "./Standings.module.css";

export default function Standings(props: any) {
  const result = props.teamsData;
  const ranks = result.sort((a: { score: number }, b: { score: number }) => {
    return b.score - a.score;
  });

  ranks[0].rank = "1st";
  ranks[1].rank = "2nd";
  ranks[2].rank = "3rd";
  ranks[3].rank = "4th";
  ranks[4].rank = "5th";
  ranks[5].rank = "6th";
  ranks[6].rank = "7th";
  ranks[7].rank = "8th";

  const calcScore = (team: string) => {
    const arr = [
      props.formData.pointsE,
      props.formData.pointsS,
      props.formData.pointsW,
      props.formData.pointsN,
    ];
    const adjustedArr = [];
    for (let i = 0; i < arr.length; i++) {
      adjustedArr.push(arr[i] + 4 - i);
    }
    const sort = adjustedArr.slice().sort((a, b) => {
      return b - a;
    });
    const rank = adjustedArr.map((p) => {
      return sort.indexOf(p) + 1;
    });

    const pointsConvert = (placement: number, points: number) => {
      switch (placement) {
        case 1:
          return Math.round((points / 1000 + 50) * 10) / 10;
        case 2:
          return Math.round((points / 1000 + 10) * 10) / 10;
        case 3:
          return Math.round((points / 1000 - 10) * 10) / 10;
        case 4:
          return Math.round((points / 1000 - 30) * 10) / 10;
      }
    };

    const finalScoreArr = [];
    for (let i = 0; i < arr.length; i++) {
      finalScoreArr.push(pointsConvert(rank[i], arr[i]));
    }

    switch (team) {
      case props.formData.teamE:
        return finalScoreArr[0];
      case props.formData.teamS:
        return finalScoreArr[1];
      case props.formData.teamW:
        return finalScoreArr[2];
      case props.formData.teamN:
        return finalScoreArr[3];
      default:
        return 0;
    }
  };

  const teamsList = [];
  for (let i = 0; i < ranks.length; i++) {
    const margin = Math.abs(ranks[i].score - ranks[Math.max(i - 1, 0)].score);
    const score = calcScore(ranks[i].team);
    teamsList.push(
      <tr key={ranks[i].team}>
        <td>{ranks[i].rank}</td>
        <td>{ranks[i].team}</td>
        <td>{ranks[i].score}</td>
        <td>{margin == 0 ? "-" : margin.toFixed(1)}</td>
        <td
          className={`${(score as number) > 0 ? "text-green-700" : ""} ${
            (score as number) < 0 ? " text-red-700" : ""
          }`}
        >
          {props.formData.final
            ? `${
                score == 0
                  ? "-"
                  : `${(score as number) > 0 ? `${"+" + score}` : score}`
              }`
            : ""}
        </td>
        <td>{ranks[i].score + score}</td>
      </tr>
    );
  }

  return (
    <div className="pl-16">
      <div className="text-2xl font-bold text-center p-4 mb-2">Standings</div>
      <table
        className={`${classes.standings} border border-white  table-auto text-nowrap text-center mb-4`}
      >
        <thead className="bg-slate-600">
          <tr>
            <th>Rank</th>
            <th>Team</th>
            <th>Score</th>
            <th>Margin</th>
            <th>+/-</th>
            <th>Post</th>
          </tr>
        </thead>
        <tbody className="bg-slate-100 text-black">{teamsList}</tbody>
      </table>
    </div>
  );
}
