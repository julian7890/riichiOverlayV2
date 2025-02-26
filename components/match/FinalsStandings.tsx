"use client";
import { useEffect, useState } from "react";
import classes from "./FinalsStandings.module.css";

export default function Standings(props: any) {
  const practiceGameId = "66fabe918e4cf902f96e8096";
  const [result, setResult] = useState(props.teamsData);
  const [finalsResult, setFinalsResult] = useState(props.finalsTeamData);

  const ranks = result.sort((a: { score: number }, b: { score: number }) => {
    return b.score - a.score;
  });

  const finalsRanks = finalsResult.sort(
    (a: { score: number }, b: { score: number }) => {
      return b.score - a.score;
    }
  );

  const standings = ranks.map((e: { score: any }) => e.score);

  for (let i = 0; i < ranks.length; i++) {
    ranks[i].rank = standings.indexOf(ranks[i].score);
  }

  const ranksConverter = (index: number) => {
    switch (index) {
      case 0:
        return "1st";
      case 1:
        return "2nd";
      case 2:
        return "3rd";
      case 3:
        return "4th";
      case 4:
        return "5th";
      case 5:
        return "6th";
      case 6:
        return "7th";
      case 7:
        return "8th";
    }
  };

  const calcScore = (team: string) => {
    const arr = [
      props.formData.pointsE,
      props.formData.pointsS,
      props.formData.pointsW,
      props.formData.pointsN,
    ];
    const adjustedArr = [];
    if (props.formData.splitTie == "false") {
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

    const pointsConvert = (placement: number, points: number) => {
      let oka = Math.round(
        ((props.formData.setting.returnPoint -
          props.formData.setting.startPoint) *
          4) /
          1000
      );
      if (props.formData.splitTie == "false") {
        switch (placement) {
          case 1:
            return (
              Math.round(
                ((points - props.formData.setting.returnPoint) / 1000 +
                  30 +
                  oka) *
                  10
              ) / 10
            );
          case 2:
            return (
              Math.round(
                ((points - props.formData.setting.returnPoint) / 1000 + 10) * 10
              ) / 10
            );

          case 3:
            return (
              Math.round(
                ((points - props.formData.setting.returnPoint) / 1000 - 10) * 10
              ) / 10
            );

          case 4:
            return (
              Math.round(
                ((points - props.formData.setting.returnPoint) / 1000 - 30) * 10
              ) / 10
            );
        }
      } else {
        interface Arr {
          [key: number]: number;
        }
        const frequencyArr: Arr = {};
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
              Math.round(
                ((points - props.formData.setting.returnPoint) / 1000 +
                  uma +
                  oka) *
                  10
              ) / 10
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
            return (
              Math.round(
                ((points - props.formData.setting.returnPoint) / 1000 + uma2) *
                  10
              ) / 10
            );

          case 3:
            let uma3 = -10;
            if (frequencyArr[3] == 2) {
              uma3 = (uma3 - 30) / 2;
            }
            return (
              Math.round(
                ((points - props.formData.setting.returnPoint) / 1000 + uma3) *
                  10
              ) / 10
            );

          case 4:
            return (
              Math.round(
                ((points - props.formData.setting.returnPoint) / 1000 - 30) * 10
              ) / 10
            );
        }
      }
    };

    const finalScoreArr = [];
    for (let i = 0; i < arr.length; i++) {
      finalScoreArr.push(pointsConvert(rank[i], arr[i]));
    }

    switch (team) {
      case props.formData.teamE:
        return (
          Math.round(
            (finalScoreArr[0]! -
              props.formData.chombo[0] * 20 -
              props.formData.late[0] * 20) *
              10
          ) / 10
        );
      case props.formData.teamS:
        return (
          Math.round(
            (finalScoreArr[1]! -
              props.formData.chombo[1] * 20 -
              props.formData.late[1] * 20) *
              10
          ) / 10
        );
      case props.formData.teamW:
        return (
          Math.round(
            (finalScoreArr[2]! -
              props.formData.chombo[2] * 20 -
              props.formData.late[2] * 20) *
              10
          ) / 10
        );
      case props.formData.teamN:
        return (
          Math.round(
            (finalScoreArr[3]! -
              props.formData.chombo[3] * 20 -
              props.formData.late[3] * 20) *
              10
          ) / 10
        );
      default:
        return 0;
    }
  };

  if (!props.formData.applied) {
    for (let t of finalsRanks) {
      const score = calcScore(t.team);
      t.gain = score;
      t.post = Math.round((t.score + score) * 10) / 10;
    }
  }

  const newRankArr = [...finalsRanks].sort(
    (a: { post: number }, b: { post: number }) => {
      return b.post - a.post;
    }
  );

  const newStandings = newRankArr.map((e: { post: any }) => e.post);

  for (let t of finalsRanks) {
    t.newRank = newStandings.indexOf(t.post);
  }

  const topFourList = structuredClone(ranks.slice(0, 4));
  topFourList.map(
    (team: { score: any }) =>
      (team.score = Math.round((team.score * 10) / 2) / 10)
  );

  const teamsList = [];

  for (let i = 0; i < ranks.length; i++) {
    const margin = Math.abs(
      finalsRanks[i]?.score - finalsRanks[Math.max(i - 1, 0)]?.score
    );
    const rankChange = finalsRanks[i]?.rank - finalsRanks[i]?.newRank;

    teamsList.push(
      <tr key={ranks[i].team} className={i >= 4 ? "bg-slate-600/50" : ""}>
        <td>
          {i < 4
            ? ranksConverter(finalsRanks[i]?.rank)
            : ranksConverter(ranks[i].rank)}
        </td>
        <td>{i < 4 ? finalsRanks[i]?.team : ranks[i].team}</td>
        <td>
          {i < 4 ? finalsRanks[i]?.score.toFixed(1) : ranks[i].score.toFixed(1)}
        </td>
        <td className="hidden md:table-cell">
          {margin == 0 || i >= 4 ? "-" : margin.toFixed(1)}
        </td>
        <td
          className={`${
            (finalsRanks[i]?.gain as number) > 0 ? "text-green-700" : ""
          } ${(finalsRanks[i]?.gain as number) < 0 ? " text-red-700" : ""}`}
        >
          {i < 4
            ? props.formData.final
              ? `${
                  finalsRanks[i]?.gain == 0
                    ? "-"
                    : `${
                        (finalsRanks[i]?.gain as number) > 0
                          ? `${"+" + finalsRanks[i]?.gain}`
                          : finalsRanks[i]?.gain
                      }`
                }`
              : ""
            : ""}
        </td>
        <td className="hidden md:table-cell">
          {i < 4 ? (props.formData.final ? finalsRanks[i]?.post : "") : ""}
        </td>
        <td className="hidden md:table-cell">
          <div className="w-5/6 flex justify-between pl-5">
            {i < 4
              ? props.formData.final
                ? ranksConverter(finalsRanks[i]?.newRank)
                : ""
              : ""}
            {props.formData.final ? (
              rankChange < 0 ? (
                <div className="text-red-700">&#9660;</div>
              ) : rankChange > 0 ? (
                <div className="text-green-700">&#9650;</div>
              ) : (
                ""
              )
            ) : (
              ""
            )}
          </div>
        </td>
      </tr>
    );
  }

  const updateTeamCurrent = async (ranks: any) => {
    if (props.formData.id == practiceGameId) {
      alert("Practice Game");
      return;
    }

    for await (let team of ranks) {
      if (
        [
          props.formData.teamE,
          props.formData.teamS,
          props.formData.teamW,
          props.formData.teamN,
        ].includes(team.team)
      ) {
        team.gain = 0;
        team.rank = team.newRank;
        team.score = team.post;
      }
      try {
        const res = await fetch("/api/finalsteam", {
          method: "POST",
          body: JSON.stringify(team),
        });
        const updatedData = await res.json();
        console.log(updatedData);
      } catch (error) {
        console.log(error);
      }
    }

    const finalScoreE = calcScore(props.formData.teamE);
    const finalScoreS = calcScore(props.formData.teamS);
    const finalScoreW = calcScore(props.formData.teamW);
    const finalScoreN = calcScore(props.formData.teamN);

    const gameData = {
      date: props.formData.date,
      timestamp: new Date(),
      table: 1,
      game: props.formData.game,
      playerE: props.formData.playerE,
      playerN: props.formData.playerN,
      playerS: props.formData.playerS,
      playerW: props.formData.playerW,
      pointsE: props.formData.pointsE,
      pointsN: props.formData.pointsN,
      pointsS: props.formData.pointsS,
      pointsW: props.formData.pointsW,
      teamE: props.formData.teamE,
      teamN: props.formData.teamN,
      teamS: props.formData.teamS,
      teamW: props.formData.teamW,
      scoreE: finalScoreE,
      scoreS: finalScoreS,
      scoreW: finalScoreW,
      scoreN: finalScoreN,
      chombo: [
        props.formData.chombo[0],
        props.formData.chombo[1],
        props.formData.chombo[2],
        props.formData.chombo[3],
      ],
      late: [
        props.formData.late[0],
        props.formData.late[1],
        props.formData.late[2],
        props.formData.late[3],
      ],
    };
    try {
      const gameResult = await fetch("/api/finalsresult", {
        method: "POST",
        body: JSON.stringify(gameData),
      });
      console.log(await gameResult.json());
    } catch (error) {
      console.log(error);
    }
    setFinalsResult(finalsRanks);
    setTimeout(() => {
      props.onApplyResult();
    }, 1000);
  };

  const updateTeam = async (ranks: any) => {
    for await (let team of finalsRanks) {
      try {
        const res = await fetch("/api/finalsteam", {
          method: "POST",
          body: JSON.stringify(team),
        });
        const updatedData = await res.json();
        // console.log({ "Result Reflected": updatedData });
      } catch (error) {
        console.log(error);
      }
    }
  };

  useEffect(() => {
    if (props.formData.id == practiceGameId) return;

    if (props.formData.final && !props.formData.applied) updateTeam(ranks);
  }, [props.formData.final]);

  return (
    <div className="md:pl-16 flex flex-col justify-center">
      <div className="text-2xl font-bold text-center p-4 mb-2">Standings</div>
      <table
        className={`${classes.standings} border border-white  table-auto text-nowrap text-center mb-4`}
      >
        <thead className="bg-slate-600">
          <tr>
            <th>Rank</th>
            <th>Team</th>
            <th>Score</th>
            <th className="hidden md:table-cell">Margin</th>
            <th>+/-</th>
            <th className="hidden md:table-cell">Post</th>
            <th className="hidden md:table-cell">New Rank</th>
          </tr>
        </thead>
        <tbody className="bg-slate-100 text-black">{teamsList}</tbody>
      </table>
      <div className="flex justify-between py-4">
        <button
          className={` p-4 text-lg md:text-xl  rounded-md ${
            props.formData.standing
              ? "bg-red-700 text-white hover:bg-red-600"
              : "bg-gray-700 text-gray-400 hover:bg-gray-600"
          }`}
          onClick={props.onToggleHandler}
          name="standing"
        >
          {props.formData.standing ? "Hide Standings" : "Show Standings"}
        </button>
        <button
          disabled={props.formData.applied || !props.formData.final}
          className={`p-4 text-lg md:text-xl rounded-md ${
            props.formData.applied
              ? "bg-red-700/50 text-white/50"
              : props.formData.final
              ? "bg-gray-700 text-gray-400 hover:bg-gray-600"
              : "bg-gray-700/50 text-gray-400/50 hover:bg-gray-600"
          }  ${!props.formData.final ? "pointer-events-none" : ""}`}
          onClick={(e) => {
            e.preventDefault();
            if (
              confirm(
                "Score and new ranks resulting from this match will be reflected."
              )
            ) {
              updateTeamCurrent(finalsRanks);
            }
          }}
          name="applyResults"
        >
          {props.formData.applied ? "Results Saved" : "Save Results"}
        </button>
      </div>
    </div>
  );
}
