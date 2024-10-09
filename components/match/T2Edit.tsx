"use client";

import { useEffect, useState } from "react";
import Penalty from "./Penalty";

type teamPosition = "teamE" | "teamS" | "teamW" | "teamN";

export default function T2Edit(props: any) {
  const practiceGameId = "66fabe918e4cf902f96e8096";
  const [formData, setFormData] = useState(props.matchData);
  const [result, setResult] = useState(props.teamsData);
  const [showPenalty, setShowPenalty] = useState(false);
  const ranks = result.sort((a: { score: number }, b: { score: number }) => {
    return b.score - a.score;
  });

  const penaltyHandler = (e: any) => {
    e.preventDefault();
    setShowPenalty(!showPenalty);
  };

  const chomboHandler = (e: any) => {
    e.preventDefault();
    const fieldName = e.target.name;
    const position = fieldName.at(-1);

    const indexArr = ["E", "S", "W", "N"];
    const index = indexArr.indexOf(position);
    const newChombo = formData.t2Data.chombo.map(
      (current: number, i: number) => {
        if (i === index) {
          return +e.target.value;
        } else {
          return current;
        }
      }
    );
    setFormData((prevState: any) => ({
      ...prevState,
      t2Data: { ...prevState.t2Data, chombo: newChombo },
    }));
  };

  const lateHandler = (e: any) => {
    e.preventDefault();
    const fieldName = e.target.name;
    const position = fieldName.at(-1);

    const indexArr = ["E", "S", "W", "N"];
    const index = indexArr.indexOf(position);
    const newLate = formData.t2Data.late.map((current: number, i: number) => {
      if (i === index) {
        return +e.target.value;
      } else {
        return current;
      }
    });
    setFormData((prevState: any) => ({
      ...prevState,
      t2Data: { ...prevState.t2Data, late: newLate },
    }));
  };

  const inputHandler = (e: any) => {
    e.preventDefault();
    const fieldName = e.target.name;
    const fieldValue = e.target.value;

    setFormData((prevState: any) => ({
      ...prevState,
      t2Data: { ...prevState.t2Data, [fieldName]: fieldValue },
    }));
  };

  const toggleHandler = async (e: any) => {
    e.preventDefault();
    const fieldName = e.target.name;

    if (!formData[fieldName]) {
      setFormData((prevState: any) => ({
        ...prevState,
        [fieldName]: true,
      }));
      try {
        await fetch("/api/match", {
          method: "POST",
          body: JSON.stringify({
            id: formData.id,
            updateData: {
              t2Show: true,
            },
          }),
        });
      } catch (error) {
        console.log(error);
      }
    } else {
      setFormData((prevState: any) => ({
        ...prevState,
        [fieldName]: false,
      }));
      try {
        await fetch("/api/match", {
          method: "POST",
          body: JSON.stringify({
            id: formData.id,
            updateData: {
              t2Show: false,
            },
          }),
        });
      } catch (error) {
        console.log(error);
      }
    }
  };


  const updatePrisma = async (updateData: any) => {
    try {
      const res = await fetch("/api/match", {
        method: "POST",
        body: JSON.stringify({ id: props.matchData.id, updateData }),
      });
      const updatedData = await res.json();
      // console.log({ "Prisma database updated": updatedData });
    } catch (error) {
      console.log(error);
    }
  };

  const numInputHandler = (e: any) => {
    const fieldName = e.target.name;
    let fieldValue = +e.target.value;

    setFormData((prevState: any) => ({
      ...prevState,
      t2Data: { ...prevState.t2Data, [fieldName]: fieldValue },
    }));
  };

  const setPointsAll = (e: any) => {
    e.preventDefault();
    setFormData((prevState: any) => ({
      ...prevState,
      pointsE: e.target.value,
      pointsS: e.target.value,
      pointsW: e.target.value,
      pointsN: e.target.value,
    }));
  };

  const teamOptions = [];
  for (let t of props.teamsData) {
    {
      teamOptions.push(
        <option value={t.team} key={t.team}>
          {t.team}
        </option>
      );
    }
  }

  const playerSelection = (teamPosition: teamPosition) => {
    if (formData.t2Data[teamPosition]) {
      const playerOptions = [];
      const teamSelected = props.teamsData.find(
        (team: any) => team.team == formData.t2Data[teamPosition]
      );
      for (let m of teamSelected.members) {
        playerOptions.push(
          <option value={m} key={m + teamPosition}>
            {m}
          </option>
        );
      }
      return playerOptions;
    }
  };

  useEffect(() => {
    const updateData = {
      t2Data: { ...formData.t2Data },
      id: undefined,
    };
    updatePrisma(updateData);
  }, [formData.t2Data]);

  const calcScore = (team: string) => {
    const arr = [
      formData.t2Data.pointsE,
      formData.t2Data.pointsS,
      formData.t2Data.pointsW,
      formData.t2Data.pointsN,
    ];
    const adjustedArr = [];
    if (formData.splitTie == "false") {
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
        ((formData.setting.returnPoint - formData.setting.startPoint) * 4) /
          1000
      );
      if (formData.splitTie == "false") {
        switch (placement) {
          case 1:
            return (
              Math.round(
                ((points - formData.setting.returnPoint) / 1000 + 30 + oka) * 10
              ) / 10
            );
          case 2:
            return (
              Math.round(
                ((points - formData.setting.returnPoint) / 1000 + 10) * 10
              ) / 10
            );

          case 3:
            return (
              Math.round(
                ((points - formData.setting.returnPoint) / 1000 - 10) * 10
              ) / 10
            );

          case 4:
            return (
              Math.round(
                ((points - formData.setting.returnPoint) / 1000 - 30) * 10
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
                ((points - formData.setting.returnPoint) / 1000 + uma + oka) *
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
                ((points - formData.setting.returnPoint) / 1000 + uma2) * 10
              ) / 10
            );

          case 3:
            let uma3 = -10;
            if (frequencyArr[3] == 2) {
              uma3 = (uma3 - 30) / 2;
            }
            return (
              Math.round(
                ((points - formData.setting.returnPoint) / 1000 + uma3) * 10
              ) / 10
            );

          case 4:
            return (
              Math.round(
                ((points - formData.setting.returnPoint) / 1000 - 30) * 10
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
      case formData.t2Data.teamE:
        return (
          Math.round(
            (finalScoreArr[0]! -
              formData.t2Data.chombo[0] * 20 -
              formData.t2Data.late[0] * 20) *
              10
          ) / 10
        );
      case formData.t2Data.teamS:
        return (
          Math.round(
            (finalScoreArr[1]! -
              formData.t2Data.chombo[1] * 20 -
              formData.t2Data.late[1] * 20) *
              10
          ) / 10
        );
      case formData.t2Data.teamW:
        return (
          Math.round(
            (finalScoreArr[2]! -
              formData.t2Data.chombo[2] * 20 -
              formData.t2Data.late[2] * 20) *
              10
          ) / 10
        );
      case formData.t2Data.teamN:
        return (
          Math.round(
            (finalScoreArr[3]! -
              formData.t2Data.chombo[3] * 20 -
              formData.t2Data.late[3] * 20) *
              10
          ) / 10
        );
      default:
        return 0;
    }
  };

  const updateTeamCurrent = async (ranks: any) => {
    if (formData.id == practiceGameId) {
      alert("Practice Game");
      return;
    }
    for await (let team of ranks) {
      if (
        [
          formData.t2Data.teamE,
          formData.t2Data.teamS,
          formData.t2Data.teamW,
          formData.t2Data.teamN,
        ].includes(team.team)
      ) {
        const score = calcScore(team.team);
        team.gain = score;
        team.post = Math.round((team.score + score) * 10) / 10;
        team.gain = 0;
        team.rank = team.newRank;
        team.score = team.post;
        try {
          const res = await fetch("/api/team", {
            method: "POST",
            body: JSON.stringify(team),
          });
          const updatedData = await res.json();
          console.log(updatedData);
        } catch (error) {
          console.log(error);
        }
      }
    }

    const finalScoreE = calcScore(formData.t2Data.teamE);
    const finalScoreS = calcScore(formData.t2Data.teamS);
    const finalScoreW = calcScore(formData.t2Data.teamW);
    const finalScoreN = calcScore(formData.t2Data.teamN);

    const gameData = {
      date: formData.date,
      timestamp: new Date(),
      table: 2,
      game: formData.game,
      playerE: formData.t2Data.playerE,
      playerN: formData.t2Data.playerN,
      playerS: formData.t2Data.playerS,
      playerW: formData.t2Data.playerW,
      pointsE: +formData.t2Data.pointsE,
      pointsN: +formData.t2Data.pointsN,
      pointsS: +formData.t2Data.pointsS,
      pointsW: +formData.t2Data.pointsW,
      teamE: formData.t2Data.teamE,
      teamN: formData.t2Data.teamN,
      teamS: formData.t2Data.teamS,
      teamW: formData.t2Data.teamW,
      scoreE: finalScoreE,
      scoreS: finalScoreS,
      scoreW: finalScoreW,
      scoreN: finalScoreN,
      chombo: [
        formData.chombo[0],
        formData.chombo[1],
        formData.chombo[2],
        formData.chombo[3],
      ],
      late: [
        formData.late[0],
        formData.late[1],
        formData.late[2],
        formData.late[3],
      ],
    };
    try {
      const gameResult = await fetch("/api/result", {
        method: "POST",
        body: JSON.stringify(gameData),
      });
      console.log(gameResult);
    } catch (error) {
      console.log(error);
    }
    setResult(ranks);
    setFormData((prevState: any) => ({
      ...prevState,
      t2Data: { ...prevState.t2Data, applied: true },
    }));
  };

  const resetHandler = (e: any) => {
    e.preventDefault();
    if (formData.t2Data.applied) {
      alert("Game results already submitted.");
      return;
    }
    if (
      confirm("Are you sure you want to reset the match? (25,000 points All)")
    ) {
      const resetData = {
        applied: false,
        wind: "east",
        round: 1,
        pointsE: formData.setting.startPoint,
        pointsS: formData.setting.startPoint,
        pointsW: formData.setting.startPoint,
        pointsN: formData.setting.startPoint,
        chombo: [0, 0, 0, 0],
        late: [0, 0, 0, 0],
      };
      setFormData((prevState: any) => ({
        ...prevState,
        t2Data: { ...prevState.t2Data, ...resetData },
      }));
    }
  };

  return (
    <form
      className="w-full flex flex-col justify-around items-center"
      onSubmit={(e) => {
        e.preventDefault();
        if (
          confirm(
            "Score and new ranks resulting from this match will be reflected."
          )
        ) {
          updateTeamCurrent(ranks);
        }
      }}
    >
      <div className="flex flex-col justify-around" id="matchDetails">
        <div className="text-2xl basis-full py-4 font-bold text-center">
          Table 2 Match Details
        </div>

        <div className="flex flex-col justify-center items-center mx-4 gap-4">
          <div className="flex flex-col gap-4">
            <div className="flex gap-4" id="wind">
              <button
                className={`text-2xl border border-white p-2 rounded-lg ${
                  formData.t2Data.wind == "east" ? "bg-yellow-600" : ""
                } `}
                name="wind"
                value={"east"}
                onClick={inputHandler}
              >
                EAST
              </button>
              <button
                className={`text-2xl border border-white p-2 rounded-lg ${
                  formData.t2Data.wind == "south" ? "bg-yellow-600" : ""
                } `}
                name="wind"
                value={"south"}
                onClick={inputHandler}
              >
                SOUTH
              </button>
            </div>
            <div className="flex gap-4 text-2xl p-2">
              <div>Round</div>
              <input
                className="text-black text-center"
                type="number"
                name="round"
                min={1}
                max={4}
                value={formData.t2Data.round}
                onChange={numInputHandler}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 p-6">
          <div className="flex gap-4 justify-center">
            <div>ID</div>
            <div>{props.matchData.id}</div>
          </div>
          <button
            className={`${
              formData.t2Show
                ? "bg-red-700 text-white hover:bg-red-600"
                : "bg-gray-700 text-gray-400 hover:bg-gray-600"
            }`}
            onClick={toggleHandler}
            name="t2Show"
          >
            {formData.t2Show ? "T2 Info Showing" : "Show T2 Info"}
          </button>
          <button
            className="bg-gray-700 text-gray-400 hover:bg-gray-600"
            onClick={penaltyHandler}
            name="penalty"
          >
            Penalty
          </button>
          <button
            className={`${"bg-gray-700 text-gray-400 hover:bg-gray-600"}`}
            onClick={resetHandler}
            name="showInfo"
          >
            {`Reset Match`}
          </button>
        </div>
      </div>

      <div className="flex flex-col" id="playerInfo">
        <div className="text-2xl font-bold pt-2 md:py-4 text-center">
          Player Info
        </div>

        <div className="flex">
          <div className="flex flex-col gap-1">
            <div className="flex justify-end md:justify-around text-center md:pl-12">
              <div className="hidden md:block md:w-[200px]">Team</div>
              <div className="hidden md:block md:w-[130px]">Player</div>
              <div className="w-20 md:w-[144px]">Points</div>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="flex gap-1">
                <div className="w-12 flex items-center">East</div>
                <div className="flex flex-col md:flex-row gap-2 md:gap-1">
                  <select
                    className="text-black"
                    name="teamE"
                    id="teamE"
                    value={formData.t2Data.teamE}
                    onChange={inputHandler}
                    required
                  >
                    <option value="" hidden>
                      Select Team
                    </option>
                    {teamOptions}
                  </select>
                  <select
                    className="text-black"
                    name="playerE"
                    id="playerE"
                    value={formData.t2Data.playerE}
                    onChange={inputHandler}
                    required
                  >
                    <option value="" hidden>
                      Select Player
                    </option>
                    {playerSelection("teamE")}
                  </select>
                </div>

                <input
                  type="tel"
                  className="text-black w-20 md:w-36 text-center"
                  name="pointsE"
                  id="pointsE"
                  step={100}
                  pattern="^0+$|^-?\d+00$"
                  value={formData.t2Data.pointsE}
                  onChange={inputHandler}
                />
              </div>
              <div className="flex gap-1">
                <div className="w-12">South</div>
                <div className="flex flex-col md:flex-row gap-2 md:gap-1">
                  <select
                    className="text-black"
                    name="teamS"
                    id="teamS"
                    value={formData.t2Data.teamS}
                    onChange={inputHandler}
                    required
                  >
                    <option value="" hidden>
                      Select Team
                    </option>
                    {teamOptions}
                  </select>
                  <select
                    className="text-black"
                    name="playerS"
                    id="playerS"
                    value={formData.t2Data.playerS}
                    onChange={inputHandler}
                    required
                  >
                    <option value="" hidden>
                      Select Player
                    </option>
                    {playerSelection("teamS")}
                  </select>
                </div>
                <input
                  type="tel"
                  className="text-black w-20 md:w-36 text-center"
                  name="pointsS"
                  id="pointsS"
                  step={100}
                  pattern="^0+$|^-?\d+00$"
                  value={formData.t2Data.pointsS}
                  onChange={inputHandler}
                />
              </div>
              <div className="flex gap-1">
                <div className="w-12">West</div>
                <div className="flex flex-col md:flex-row gap-2 md:gap-1">
                  <select
                    className="text-black"
                    name="teamW"
                    id="teamW"
                    value={formData.t2Data.teamW}
                    onChange={inputHandler}
                    required
                  >
                    <option value="" hidden>
                      Select Team
                    </option>
                    {teamOptions}
                  </select>
                  <select
                    className="text-black"
                    name="playerW"
                    id="playerW"
                    value={formData.t2Data.playerW}
                    onChange={inputHandler}
                    required
                  >
                    <option value="" hidden>
                      Select Player
                    </option>
                    {playerSelection("teamW")}
                  </select>
                </div>
                <input
                  type="tel"
                  className="text-black w-20 md:w-36 text-center"
                  name="pointsW"
                  id="pointsW"
                  step={100}
                  pattern="^0+$|^-?\d+00$"
                  value={formData.t2Data.pointsW}
                  onChange={inputHandler}
                />
              </div>
              <div className="flex gap-1">
                <div className="w-12">North</div>
                <div className="flex flex-col md:flex-row gap-2 md:gap-1">
                  <select
                    className="text-black"
                    name="teamN"
                    id="teamN"
                    value={formData.t2Data.teamN}
                    onChange={inputHandler}
                    required
                  >
                    <option value="" hidden>
                      Select Team
                    </option>
                    {teamOptions}
                  </select>
                  <select
                    className="text-black"
                    name="playerN"
                    id="playerN"
                    value={formData.t2Data.playerN}
                    onChange={inputHandler}
                    required
                  >
                    <option value="" hidden>
                      Select Player
                    </option>
                    {playerSelection("teamN")}
                  </select>
                </div>
                <input
                  type="tel"
                  className="text-black w-20 md:w-36 text-center"
                  name="pointsN"
                  id="pointsN"
                  step={100}
                  pattern="^0+$|^-?\d+00$"
                  value={formData.t2Data.pointsN}
                  onChange={inputHandler}
                />
              </div>
            </div>
          </div>

          {/* <div className="flex justify-around">
            <Button value={25000} onClick={setPointsAll} />
            <Button value={30000} onClick={setPointsAll} />
            <Button value={35000} onClick={setPointsAll} />
          </div> */}
        </div>
        <div className="flex gap-2 justify-center p-4">
          Total Points:
          <div>
            {(
              +formData.t2Data.pointsE +
              +formData.t2Data.pointsS +
              +formData.t2Data.pointsW +
              +formData.t2Data.pointsN
            ).toLocaleString()}
          </div>
        </div>
        <button
          disabled={
            formData.t2Data.applied ||
            formData.t2Data.wind !== "south" ||
            formData.t2Data.round !== 4
          }
          className={` p-4 text-lg md:text-xl rounded-md mt-10 ${
            formData.t2Data.applied
              ? "bg-red-700/50 text-white/50"
              : formData.t2Data.wind !== "south" || formData.t2Data.round !== 4
              ? "bg-gray-700/50 text-gray-400/50 hover:bg-gray-600"
              : "bg-gray-700 text-gray-400 hover:bg-gray-600"
          }
        ${
          formData.t2Data.wind !== "south" || formData.t2Data.round !== 4
            ? "pointer-events-none"
            : ""
        }`}
          name="applyResults"
        >
          {formData.t2Data.applied ? "Results Saved" : "Save Results"}
        </button>
      </div>
      <div className={`${showPenalty ? "" : "hidden"}`}>
        <Penalty
          formData={formData}
          chomboHandler={chomboHandler}
          lateHandler={lateHandler}
          penaltyHandler={penaltyHandler}
          table={2}
        />
      </div>
    </form>
  );
}
