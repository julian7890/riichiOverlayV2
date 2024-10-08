"use client";

import { useEffect, useState } from "react";
import classes from "./CommentatorStandings.module.css";

export default function Standings(props: any) {
  const [result, setResult] = useState(props.teamsData);
  const [form, setForm] = useState(props.formData);

  const ranks = result.sort((a: { score: number }, b: { score: number }) => {
    return b.score - a.score;
  });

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

  const calcScore = (
    arr: Array<number>,
    teamArr: Array<string>,
    team: string,
    chombo: Array<number>,
    late: Array<number>
  ) => {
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
      case teamArr[0]:
        return finalScoreArr[0]! - chombo[0] * 20 - late[0] * 20;
      case teamArr[1]:
        return finalScoreArr[1]! - chombo[1] * 20 - late[1] * 20;
      case teamArr[2]:
        return finalScoreArr[2]! - chombo[2] * 20 - late[2] * 20;
      case teamArr[3]:
        return finalScoreArr[3]! - chombo[3] * 20 - late[3] * 20;
      default:
        return 0;
    }
  };

  for (let t of ranks) {
    if ([form.teamE, form.teamS, form.teamW, form.teamN].includes(t.team)) {
      if (!props.formData.applied) {
        const score = calcScore(
          [form.pointsE, form.pointsS, form.pointsW, form.pointsN],
          [form.teamE, form.teamS, form.teamW, form.teamN],
          t.team,
          form.chombo,
          form.late
        );

        t.gain = score;
        t.post = t.score + score;
      }
    } else {
      if (!props.formData.t2Data.applied) {
        const scoreT2 = calcScore(
          [
            form.t2Data.pointsE,
            form.t2Data.pointsS,
            form.t2Data.pointsW,
            form.t2Data.pointsN,
          ],
          [
            form.t2Data.teamE,
            form.t2Data.teamS,
            form.t2Data.teamW,
            form.t2Data.teamN,
          ],
          t.team,
          form.t2Data.chombo,
          form.t2Data.late
        );
        t.gain = scoreT2;
        t.post = t.score + scoreT2;
      }
    }
  }

  const newRankArr = [...ranks].sort(
    (a: { post: number }, b: { post: number }) => {
      return b.post - a.post;
    }
  );

  const newStandings = newRankArr.map((e: { post: any }) => e.post);

  for (let t of ranks) {
    t.newRank = newStandings.indexOf(t.post);
  }

  const teamsList = [];

  for (let i = 0; i < ranks.length; i++) {
    const margin = Math.abs(ranks[i].score - ranks[Math.max(i - 1, 0)].score);
    const rankChange = ranks[i].rank - ranks[i].newRank;

    teamsList.push(
      <tr key={ranks[i].team}>
        <td>{ranksConverter(ranks[i].rank)}</td>
        <td>{ranks[i].team}</td>
        <td>{ranks[i].score}</td>
        <td className="hidden md:table-cell">
          {margin == 0 ? "-" : margin.toFixed(1)}
        </td>
        <td
          className={`${
            (ranks[i].gain as number) > 0 ? "text-green-700" : ""
          } ${(ranks[i].gain as number) < 0 ? " text-red-700" : ""}`}
        >
          {`${
            ranks[i].gain == 0
              ? "-"
              : `${
                  (ranks[i].gain as number) > 0
                    ? `${"+" + ranks[i].gain}`
                    : ranks[i].gain
                }`
          }`}
        </td>
        <td className="hidden md:table-cell">{ranks[i].post.toFixed(1)}</td>
        <td className="hidden md:table-cell">
          <div className="w-5/6 flex justify-between pl-5">
            {ranksConverter(ranks[i].newRank)}
            {rankChange < 0 ? (
              <div className="text-red-700">&#9660;</div>
            ) : rankChange > 0 ? (
              <div className="text-green-700">&#9650;</div>
            ) : (
              ""
            )}
          </div>
        </td>
      </tr>
    );
  }

  useEffect(() => {
    setForm(props.formData);
  }, [props.formData]);

  useEffect(() => {
    if (props.formData.applied || props.formData.t2Data.applied) {
      const getCurrentTeamData = async () => {
        const res = await fetch("/api/team");
        const currentTeamData = await res.json();
        setResult(currentTeamData);
      };
      getCurrentTeamData();
    }
  }, [props.formData.applied, props.formData.t2Data.applied]);

  return (
    <div className="px-16 flex flex-col justify-center items-center">
      <div className="text-2xl font-bold text-center p-4 mb-2">
        Commentator Page
      </div>
      <table
        className={`${classes.standings} border border-white table-auto text-nowrap text-center mb-8 w-1/2`}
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
    </div>
  );
}
