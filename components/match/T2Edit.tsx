"use client";

import { useEffect, useState } from "react";
import Penalty from "./Penalty";

type teamPosition = "teamE" | "teamS" | "teamW" | "teamN";

export default function T2Edit(props: any) {
  const [formData, setFormData] = useState(props.matchData);
  const [result, setResult] = useState(props.teamsData);
  const [showPenalty, setShowPenalty] = useState(false);
  const [applied, setApplied] = useState(false);
  const ranks = result.sort((a: { score: number }, b: { score: number }) => {
    return b.score - a.score;
  });

  console.log(formData);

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

  const toggleHandler = (e: any) => {
    e.preventDefault();
    const fieldName = e.target.name;
    if (!formData.t2Data[fieldName]) {
      setFormData((prevState: any) => ({
        t2Data: { ...prevState.t2Data, [fieldName]: true },
      }));
    } else {
      setFormData((prevState: any) => ({
        t2Data: { ...prevState.t2Data, [fieldName]: false },
      }));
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
    let fieldValue = parseInt(e.target.value);
    if (isNaN(fieldValue)) {
      fieldValue = 0;
    }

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
      ...formData,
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
          return Math.round(((points - 30000) / 1000 + 50) * 10) / 10;
        case 2:
          return Math.round(((points - 30000) / 1000 + 10) * 10) / 10;
        case 3:
          return Math.round(((points - 30000) / 1000 - 10) * 10) / 10;
        case 4:
          return Math.round(((points - 30000) / 1000 - 30) * 10) / 10;
      }
    };

    const finalScoreArr = [];
    for (let i = 0; i < arr.length; i++) {
      finalScoreArr.push(pointsConvert(rank[i], arr[i]));
    }

    switch (team) {
      case formData.t2Data.teamE:
        return (
          finalScoreArr[0]! -
          formData.t2Data.chombo[0] * 20 -
          formData.t2Data.late[0] * 20
        );
      case formData.t2Data.teamS:
        return (
          finalScoreArr[1]! -
          formData.t2Data.chombo[1] * 20 -
          formData.t2Data.late[1] * 20
        );
      case formData.t2Data.teamW:
        return (
          finalScoreArr[2]! -
          formData.t2Data.chombo[2] * 20 -
          formData.t2Data.late[2] * 20
        );
      case formData.t2Data.teamN:
        return (
          finalScoreArr[3]! -
          formData.t2Data.chombo[3] * 20 -
          formData.t2Data.late[3] * 20
        );
      default:
        return 0;
    }
  };

  const updateTeamCurrent = async (ranks: any) => {
    for await (let team of ranks) {
      const score = calcScore(team.team);
      team.gain = score;
      team.post = team.score + score;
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
        team.post = team.score + score;
        team.game++;
        team.gain = 0;
        team.rank = team.newRank;
        team.score = team.post;
      }
    }

    for await (let team of ranks) {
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

    const gameData = {
      date: formData.date,
      timestamp: new Date(),
      table: 2,
      game: formData.game,
      playerE: formData.t2Data.playerE,
      playerN: formData.t2Data.playerN,
      playerS: formData.t2Data.playerS,
      playerW: formData.t2Data.playerW,
      pointsE: formData.t2Data.pointsE,
      pointsN: formData.t2Data.pointsN,
      pointsS: formData.t2Data.pointsS,
      pointsW: formData.t2Data.pointsW,
      teamE: formData.t2Data.teamE,
      teamN: formData.t2Data.teamN,
      teamS: formData.t2Data.teamS,
      teamW: formData.t2Data.teamW,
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
    if (
      confirm("Are you sure you want to reset the match? (25,000 points All)")
    ) {
      const resetData = {
        applied: false,
        wind: "east",
        round: 1,
        pointsE: 25000,
        pointsS: 25000,
        pointsW: 25000,
        pointsN: 25000,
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
    <form className="w-full flex flex-col justify-around items-center">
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
              formData.t2Data.showInfo
                ? "bg-red-700 text-white hover:bg-red-600"
                : "bg-gray-700 text-gray-400 hover:bg-gray-600"
            }`}
            onClick={toggleHandler}
            name="showInfo"
          >
            {formData.t2Data.showInfo ? "T2 Info Showing" : "Show T2 Info"}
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
                  >
                    <option value="teamE" hidden>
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
                  >
                    <option value="playerE" hidden>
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
                  onChange={numInputHandler}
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
                  >
                    <option value="teamS" hidden>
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
                  >
                    <option value="playerS" hidden>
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
                  onChange={numInputHandler}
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
                  >
                    <option value="teamW" hidden>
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
                  >
                    <option value="playerW" hidden>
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
                  onChange={numInputHandler}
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
                  >
                    <option value="teamN" hidden>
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
                  >
                    <option value="playerN" hidden>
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
                  onChange={numInputHandler}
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
              formData.t2Data.pointsE +
              formData.t2Data.pointsS +
              formData.t2Data.pointsW +
              formData.t2Data.pointsN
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
              : "bg-gray-700 text-gray-400 hover:bg-gray-600"
          }
        ${
          formData.t2Data.wind !== "south" || formData.t2Data.round !== 4
            ? "pointer-events-none hidden"
            : ""
        }`}
          onClick={(e) => {
            e.preventDefault();
            if (
              confirm(
                "Score and new ranks resulting from this match will be reflected."
              )
            ) {
              updateTeamCurrent(ranks);
            }
          }}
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
