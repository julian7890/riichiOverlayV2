"use client";

import { useEffect, useState } from "react";

type teamPosition = "teamE" | "teamS" | "teamW" | "teamN";

export default function T2Edit(props: any) {
  const [formData, setFormData] = useState(props.matchData);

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
    const fieldValue = parseInt(e.target.value);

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

  return (
    <form className="flex flex-col justify-around items-center">
      <div className="flex flex-wrap justify-around" id="matchDetails">
        <div className="text-2xl basis-full py-4 font-bold text-center">
          Table 2 Match Details
        </div>

        <div className="flex flex-col justify-center items-center mx-4 gap-4">
          <div className="flex gap-4">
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
                className="text-black text-center pl-2"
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

        <div className="flex flex-col gap-4">
          <div className="flex gap-4">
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
        </div>
      </div>

      <div className="flex flex-col" id="playerInfo">
        <div className="text-2xl font-bold py-4 text-center">Player Info</div>

        <div className="flex">
          <div className="flex flex-col gap-1">
            <div className="flex justify-around text-center pl-12">
              <div className="w-[200px]">Team</div>
              <div className="w-[130px]">Player</div>
              <div className="w-[144px]">Current Points</div>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex gap-1">
                <div className="w-12">East</div>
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
                <input
                  type="number"
                  className="text-black w-36 pl-4 text-center"
                  name="pointsE"
                  id="pointsE"
                  step={100}
                  value={formData.t2Data.pointsE}
                  onChange={numInputHandler}
                />
              </div>
              <div className="flex gap-1">
                <div className="w-12">South</div>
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
                <input
                  type="number"
                  className="text-black w-36 pl-4 text-center"
                  name="pointsS"
                  id="pointsS"
                  step={100}
                  value={formData.t2Data.pointsS}
                  onChange={numInputHandler}
                />
              </div>
              <div className="flex gap-1">
                <div className="w-12">West</div>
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
                <input
                  type="number"
                  className="text-black w-36 pl-4 text-center"
                  name="pointsW"
                  id="pointsW"
                  step={100}
                  value={formData.t2Data.pointsW}
                  onChange={numInputHandler}
                />
              </div>
              <div className="flex gap-1">
                <div className="w-12">North</div>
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
                <input
                  type="number"
                  className="text-black w-36 pl-4 text-center"
                  name="pointsN"
                  id="pointsN"
                  step={100}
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
      </div>
    </form>
  );
}
