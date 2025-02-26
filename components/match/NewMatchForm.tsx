"use client";

import { useState } from "react";
import Button from "@/components/ui/SetAllButton";
import LinkButton from "../ui/LinkButton";
import { useRouter } from "next/navigation";

type teamPosition = "teamE" | "teamS" | "teamW" | "teamN";

export default function NewMatchForm(props: any) {
  const router = useRouter();

  const today = new Date();

  const [formData, setFormData] = useState({
    timestamp: today,
    setting: {
      honbaPoints: 1500,
      kiriage: "true",
      startPoint: 30000,
      returnPoint: 35000,
      splitTie: "true",
    },
    week: 1,
    game: 1,
    date: today
      .toLocaleDateString("en-US", {
        year: "2-digit",
        month: "numeric",
        day: "numeric",
      })
      .replaceAll("/", "."),
    commentator: "",
    teamE: "",
    playerE: "",
    pointsE: 30000,
    teamS: "",
    playerS: "",
    pointsS: 30000,
    teamW: "",
    playerW: "",
    pointsW: 30000,
    teamN: "",
    playerN: "",
    pointsN: 30000,
    chombo: [0, 0, 0, 0],
    late: [0, 0, 0, 0],
    dora: ["1d", "1d", "1d", "1d", "1d"],
    t2Data: {
      wind: "east",
      round: 1,
      pointsE: 30000,
      pointsS: 30000,
      pointsW: 30000,
      pointsN: 30000,
      chombo: [0, 0, 0, 0],
      late: [0, 0, 0, 0],
      applied: false,
    },
    isFinals: false,
  });

  const total =
    +formData.pointsE +
    +formData.pointsS +
    +formData.pointsW +
    +formData.pointsN;

  const inputHandler = (e: any) => {
    const fieldName = e.target.name;
    const fieldValue = e.target.value;
    if (["kiriage", "splitTie"].includes(fieldName)) {
      setFormData((prevState) => ({
        ...prevState,
        setting: { ...prevState.setting, [fieldName]: fieldValue },
      }));
    } else {
      setFormData((prevState) => ({
        ...prevState,
        [fieldName]: fieldValue,
      }));
    }
  };

  const finalsHandler = (e: any) => {
    setFormData((prevState) => ({
      ...prevState,
      isFinals: !formData.isFinals,
    }));
  };

  const numInputHandler = (e: any) => {
    const fieldName = e.target.name;
    const fieldValue = +e.target.value;
    if (["honbaPoints", "returnPoint"].includes(fieldName)) {
      setFormData((prevState) => ({
        ...prevState,
        setting: { ...prevState.setting, [fieldName]: fieldValue },
      }));
    } else {
      setFormData((prevState) => ({
        ...prevState,
        [fieldName]: fieldValue,
      }));
    }
  };

  const setPointsAll = (e: any) => {
    e.preventDefault();
    setFormData((prevState) => ({
      ...prevState,
      pointsE: +e.target.value,
      pointsS: +e.target.value,
      pointsW: +e.target.value,
      pointsN: +e.target.value,
      setting: { ...prevState.setting, startPoint: +e.target.value },
      t2Data: {
        ...prevState.t2Data,
        pointsE: +e.target.value,
        pointsS: +e.target.value,
        pointsW: +e.target.value,
        pointsN: +e.target.value,
      },
    }));
  };

  const formHandler = async (e: any) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/match", {
        method: "POST",
        body: JSON.stringify(formData),
      });
      const newMatch = await res.json();
      const newMatchId = newMatch.id;
      console.log(newMatch);
      props.updateData();
      router.push(`/edit/${newMatchId}`);
    } catch (error) {
      console.log(error);
    }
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
    if (formData[teamPosition]) {
      const playerOptions = [];
      const teamSelected = props.teamsData.find(
        (team: any) => team.team == formData[teamPosition]
      );
      for (let m of teamSelected.members) {
        playerOptions.push(
          <option value={m} key={m}>
            {m}
          </option>
        );
      }
      return playerOptions;
    }
  };

  return (
    <form className="flex flex-col justify-around items-center">
      <div className="w-3/4 flex justify-around">
        <div className="flex flex-col">
          <div className="text-2xl font-bold py-4 text-center">Match Info</div>
          <div className="flex flex-col">
            <div>Timestamp</div>
            <div className="pl-4 m-4">
              {formData.timestamp.toLocaleDateString("en-US", {
                weekday: "short",
                year: "numeric",
                month: "numeric",
                day: "numeric",
                hour: "numeric",
                minute: "numeric",
              })}
            </div>
          </div>
          <div className="flex flex-col">
            <label htmlFor="honbaPoints">Honba Points</label>
            <select
              className="text-black pl-4 m-4"
              id="honbaPoints"
              name="honbaPoints"
              value={formData.setting.honbaPoints}
              onChange={numInputHandler}
            >
              <option value={300}>Regular 300</option>
              <option value={1500}>Big Honba 1500</option>
            </select>
          </div>
          <div className="flex flex-col">
            <label htmlFor="kiriage">Kiriage</label>
            <select
              id="kiriage"
              name="kiriage"
              className="text-black pl-4 m-4"
              value={formData.setting.kiriage}
              onChange={inputHandler}
            >
              <option value="true">On</option>
              <option value="false">Off</option>
            </select>
          </div>
          <div className="flex flex-col">
            <label htmlFor="kiriage">Split Ties</label>
            <select
              id="splitTie"
              name="splitTie"
              className="text-black pl-4 m-4"
              value={formData.setting.splitTie}
              onChange={inputHandler}
            >
              <option value="true">On</option>
              <option value="false">Off</option>
            </select>
          </div>
          <div className="flex flex-col">
            <label htmlFor="week">Week</label>
            <input
              className="text-black pl-4 m-4"
              type="number"
              id="week"
              name="week"
              min="1"
              value={formData.week}
              onChange={numInputHandler}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="game">Game</label>
            <input
              className="text-black pl-4 m-4"
              type="number"
              id="game"
              name="game"
              min="1"
              value={formData.game}
              onChange={numInputHandler}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="date">Date</label>
            <input
              className="text-black pl-4 m-4"
              type="text"
              id="date"
              name="date"
              value={formData.date}
              onChange={inputHandler}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="commentator">Commentator</label>
            <input
              className="text-black pl-4 m-4"
              type="text"
              id="commentator"
              name="commentator"
              value={formData.commentator}
              onChange={inputHandler}
            />
          </div>
          <div className="flex items-center">
            <label htmlFor="isFinals">Finals</label>
            <input
              className="text-black pl-4 m-4"
              type="checkbox"
              id="isFinals"
              name="isFinals"
              checked={formData.isFinals}
              onChange={finalsHandler}
            />
          </div>
        </div>

        <div className="flex flex-col">
          <div className="text-2xl font-bold py-4 text-center">Player Info</div>
          <div>
            <div>East</div>
            <select
              className="text-black p-4 m-4"
              name="teamE"
              id="teamE"
              value={formData.teamE}
              onChange={inputHandler}
            >
              <option value="teamE" hidden>
                Select Team
              </option>
              {teamOptions}
            </select>
            <select
              className="text-black p-4 m-4"
              name="playerE"
              id="playerE"
              value={formData.playerE}
              onChange={inputHandler}
            >
              <option value="playerE" hidden>
                Select Player
              </option>
              {playerSelection("teamE")}
            </select>
            <input
              type="number"
              className="text-black p-4 m-4"
              name="pointsE"
              id="pointsE"
              step={100}
              value={formData.pointsE}
              onChange={inputHandler}
            />
          </div>

          <div>
            <div>South</div>
            <select
              className="text-black p-4 m-4"
              name="teamS"
              id="teamS"
              value={formData.teamS}
              onChange={inputHandler}
            >
              <option value="teamS" hidden>
                Select Team
              </option>
              {teamOptions}
            </select>
            <select
              className="text-black p-4 m-4"
              name="playerS"
              id="playerS"
              value={formData.playerS}
              onChange={inputHandler}
            >
              <option value="playerS" hidden>
                Select Player
              </option>
              {playerSelection("teamS")}
            </select>
            <input
              type="number"
              className="text-black p-4 m-4"
              name="pointsS"
              id="pointsS"
              step={100}
              value={formData.pointsS}
              onChange={inputHandler}
            />
          </div>

          <div>
            <div>West</div>
            <select
              className="text-black p-4 m-4"
              name="teamW"
              id="teamW"
              value={formData.teamW}
              onChange={inputHandler}
            >
              <option value="teamW" hidden>
                Select Team
              </option>
              {teamOptions}
            </select>
            <select
              className="text-black p-4 m-4"
              name="playerW"
              id="playerW"
              value={formData.playerW}
              onChange={inputHandler}
            >
              <option value="playerW" hidden>
                Select Player
              </option>
              {playerSelection("teamW")}
            </select>
            <input
              type="number"
              className="text-black p-4 m-4"
              name="pointsW"
              id="pointsW"
              step={100}
              value={formData.pointsW}
              onChange={inputHandler}
            />
          </div>

          <div>
            <div>North</div>
            <select
              className="text-black p-4 m-4"
              name="teamN"
              id="teamN"
              value={formData.teamN}
              onChange={inputHandler}
            >
              <option value="teamN" hidden>
                Select Team
              </option>
              {teamOptions}
            </select>
            <select
              className="text-black p-4 m-4"
              name="playerN"
              id="playerN"
              value={formData.playerN}
              onChange={inputHandler}
            >
              <option value="playerN" hidden>
                Select Player
              </option>
              {playerSelection("teamN")}
            </select>
            <input
              type="number"
              className="text-black p-4 m-4"
              name="pointsN"
              id="pointsN"
              step={100}
              value={formData.pointsN}
              onChange={inputHandler}
            />
          </div>

          <div className="flex justify-center text-2xl p-4">
            Total Points: {total.toLocaleString()}
          </div>
          <div className="flex justify-around">
            <Button value={25000} onClick={setPointsAll} />
            <Button value={30000} onClick={setPointsAll} />
            <Button value={35000} onClick={setPointsAll} />
          </div>
          <div className="flex flex-col justify-center items-center pt-4">
            <label htmlFor="returnPoint">Returning Points</label>
            <input
              type="number"
              className="text-black p-4 m-4"
              name="returnPoint"
              id="returnPoint"
              step={1000}
              value={formData.setting.returnPoint}
              onChange={numInputHandler}
            />
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-around items-center p-20 space-y-20">
        <button
          onClick={formHandler}
          className="text-2xl border-white border-2 p-4 rounded-md hover:bg-white/50 duration-300 cursor-pointer"
        >
          Create Match
        </button>
        <LinkButton className="text-xl" text={"Go Back"} />
      </div>
    </form>
  );
}
