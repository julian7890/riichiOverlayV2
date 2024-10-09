"use client";

import { useEffect, useState } from "react";
import * as Realm from "realm-web";
import Button from "@/components/ui/Button";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Standings from "./Standings";
import Penalty from "./Penalty";

type teamPosition = "teamE" | "teamS" | "teamW" | "teamN";

export default function MatchEdit(props: any) {
  const router = useRouter();

  const [isCollapsed, setIsCollapsed] = useState(true);
  const [showHelper, setShowHelper] = useState(false);
  const [showPenalty, setShowPenalty] = useState(false);
  const [t2Alert, setT2Alert] = useState(false);

  const [selector, setSelector] = useState(0);
  const [formData, setFormData] = useState(props.matchData);
  const [pointData, setPointData]: any = useState({
    currentPE: props.matchData.pointsE,
    currentPS: props.matchData.pointsS,
    currentPW: props.matchData.pointsW,
    currentPN: props.matchData.pointsN,
    manualPE: props.matchData.pointsE,
    manualPS: props.matchData.pointsS,
    manualPW: props.matchData.pointsW,
    manualPN: props.matchData.pointsN,
    bonusPE: props.matchData.bonus[0],
    bonusPS: props.matchData.bonus[1],
    bonusPW: props.matchData.bonus[2],
    bonusPN: props.matchData.bonus[3],
    agari: "",
    houju: "Tsumo",
    han: 2,
    fu: 30,
  });

  let plE = pointData.manualPE - pointData.currentPE;
  let plS = pointData.manualPS - pointData.currentPS;
  let plW = pointData.manualPW - pointData.currentPW;
  let plN = pointData.manualPN - pointData.currentPN;

  const [doraData, setDoraData] = useState(["1d", "1d", "1d", "1d", "1d"]);

  const total =
    +pointData.currentPE +
    +pointData.currentPS +
    +pointData.currentPW +
    +pointData.currentPN +
    +formData.kyotaku * 1000;

  const [errorMessage, setErrorMessage] = useState("");
  const [pointMessage, setPointMessage] = useState("");

  const [popup, setPopup] = useState(false);

  const popupHandler = () => {
    setPopup(!popup);
    setTimeout(() => {
      setPopup(false);
    }, 3100);
  };

  const inputHandler = (e: any) => {
    e.preventDefault();
    const fieldName = e.target.name;
    const fieldValue = e.target.value;
    if (["kiriage", "splitTie"].includes(fieldName)) {
      setFormData((prevState: any) => ({
        ...prevState,
        setting: { ...prevState.setting, [fieldName]: fieldValue },
      }));
    } else {
      setFormData((prevState: any) => ({
        ...prevState,
        [fieldName]: fieldValue,
      }));
    }
  };

  const toggleHandler = (e: any) => {
    e.preventDefault();
    const fieldName = e.target.name;
    if (!formData[fieldName]) {
      setFormData((prevState: any) => ({
        ...prevState,
        [fieldName]: true,
      }));
    } else {
      setFormData((prevState: any) => ({
        ...prevState,
        [fieldName]: false,
      }));
    }
  };

  const t2ToggleHandler = async (e: any) => {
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
    setT2Alert(false);
  };

  const chomboHandler = (e: any) => {
    e.preventDefault();
    const fieldName = e.target.name;
    const position = fieldName.at(-1);

    const indexArr = ["E", "S", "W", "N"];
    const index = indexArr.indexOf(position);
    const newChombo = formData.chombo.map((current: number, i: number) => {
      if (i === index) {
        return +e.target.value;
      } else {
        return current;
      }
    });
    setFormData((prevState: any) => ({
      ...prevState,
      chombo: newChombo,
    }));
  };

  const lateHandler = (e: any) => {
    e.preventDefault();
    const fieldName = e.target.name;
    const position = fieldName.at(-1);

    const indexArr = ["E", "S", "W", "N"];
    const index = indexArr.indexOf(position);
    const newLate = formData.late.map((current: number, i: number) => {
      if (i === index) {
        return +e.target.value;
      } else {
        return current;
      }
    });
    setFormData((prevState: any) => ({
      ...prevState,
      late: newLate,
    }));
  };

  const openRiichiHandler = (e: any) => {
    e.preventDefault();
    riichiHandler(e);
    const fieldName = e.target.name;
    const position = fieldName.at(-1);

    const indexArr = ["E", "S", "W", "N"];
    const index = indexArr.indexOf(position);
    const riichi = [...formData.riichi];

    const tenpai = "tenpai" + position;
    if (!formData[fieldName]) {
      riichi[index] = true;
      setFormData((prevState: any) => ({
        ...prevState,
        [fieldName]: true,
        riichi: riichi,
      }));
    } else {
      riichi[index] = false;
      setFormData((prevState: any) => ({
        ...prevState,
        [fieldName]: false,
        riichi: riichi,
      }));
    }
  };

  const updatePrisma = async (updateData: any) => {
    updateData.t2Data = undefined;
    updateData.term = undefined;
    try {
      const res = await fetch("/api/match", {
        method: "POST",
        body: JSON.stringify({ id: formData.id, updateData }),
      });
      const updatedData = await res.json();
      // console.log({ "Prisma database updated": updatedData });
    } catch (error) {
      console.log(error);
    }
  };

  const riichiHandler = async (e: any) => {
    e.preventDefault();
    const fieldName = e.target.name;
    const position = fieldName.at(-1);
    const indexArr = ["E", "S", "W", "N"];
    const index = indexArr.indexOf(position);
    const riichi = [...formData.riichi];

    const openRiichi = "openRiichi" + position;
    const tenpai = "tenpai" + position;
    const points = "points" + position;
    const cp = "currentP" + position;
    const mp = "manualP" + position;
    const currentPoints = formData[points];

    if (!formData.riichi[index]) {
      riichi[index] = true;
      const updateData = {
        riichi: riichi,
        [tenpai]: true,
        [points]: currentPoints - 1000,
        agari: "",
      };
      setFormData((prevState: any) => ({
        ...prevState,
        ...updateData,
        ["kyotaku"]: +prevState.kyotaku + 1,
      }));
      setPointData((prevState: any) => ({
        ...prevState,
        [cp]: currentPoints - 1000,
        [mp]: currentPoints - 1000,
      }));
      // updatePrisma(updateData);
    } else {
      riichi[index] = false;
      const updateData = {
        riichi: riichi,
        [openRiichi]: false,
        [tenpai]: false,
        [points]: currentPoints + 1000,
        agari: "",
      };
      setFormData((prevState: any) => ({
        ...prevState,
        ...updateData,
        ["kyotaku"]: Math.max(+prevState.kyotaku - 1, 0),
      }));
      setPointData((prevState: any) => ({
        ...prevState,
        [cp]: currentPoints + 1000,
        [mp]: currentPoints + 1000,
      }));
      // updatePrisma(updateData);
    }
    document.getElementById("waits" + position)!.focus();
  };

  const formatWaits = (tileString: any) => {
    let chars = tileString.split("");
    let temp = [];
    let tiles = [];
    while (chars.length) {
      let char = chars.shift();
      if ("1235468790*".includes(char)) {
        temp.unshift(char);
      } else if ("mpsz".includes(char)) {
        while (temp.length) {
          let num = temp.pop();
          if (num === "*") {
            let lastTile: any = tiles[tiles.length - 1];
            if (!lastTile.includes("(f)")) {
              tiles[tiles.length - 1] = lastTile + "(f)";
            }
          } else {
            tiles.push(num + char);
          }
        }
      } else {
        char = "";
      }
    }
    return tiles;
  };

  const waitsHandler = (e: any) => {
    const fieldName = e.target.name;
    const position = fieldName.at(-1);
    // const waitString = e.target.value;
    const waits = e.target.value;
    // const waits = formatWaits(waitString);
    const tenpai = "tenpai" + position;
    if (waits.length > 0) {
      setFormData((prevState: any) => ({
        ...prevState,
        [tenpai]: true,
        [fieldName]: waits,
      }));
    } else {
      setFormData((prevState: any) => ({
        ...prevState,
        [tenpai]: false,
        [fieldName]: waits,
      }));
    }
  };

  const numInputHandler = (e: any) => {
    const fieldName = e.target.name;
    let fieldValue = parseInt(e.target.value);
    if (isNaN(fieldValue)) {
      fieldValue = 0;
    }
    console.log(fieldValue);
    if (["honbaPoints"].includes(fieldName)) {
      setFormData((prevState: any) => ({
        ...prevState,
        setting: { ...prevState.setting, [fieldName]: fieldValue },
      }));
    } else {
      setFormData((prevState: any) => ({
        ...prevState,
        [fieldName]: fieldValue,
      }));
    }
  };

  const pointNumInputHandler = (e: any) => {
    const fieldName = e.target.name;
    let fieldValue = parseInt(e.target.value);
    if (isNaN(fieldValue)) {
      fieldValue = 0;
    }
    console.log(fieldValue);

    setPointData((prevState: any) => ({
      ...prevState,
      [fieldName]: fieldValue,
    }));
  };

  const pointDataHandler = (e: any) => {
    const fieldName = e.target.name;
    const fieldValue = e.target.value;

    if (fieldName == "agari" && fieldValue == pointData.houju) {
      setPointData((prevState: any) => ({
        ...prevState,
        [fieldName]: fieldValue,
        houju: "Tsumo",
      }));
    } else {
      setPointData((prevState: any) => ({
        ...prevState,
        [fieldName]: fieldValue,
      }));
    }
  };

  const calcBasePoint = (
    han: number,
    fu: number,
    agari: string,
    houju: string
  ) => {
    if (!agari) {
      return;
    } else if (formData.final) {
      return;
    } else {
      setErrorMessage("");
    }

    if (agari == houju) {
      setPointData((prevState: any) => ({
        ...prevState,
        houju: "Tsumo",
      }));
      return;
    }

    const oyaPosition = formData.oya.at(0).toUpperCase();
    const oyaPlayer = formData["player" + oyaPosition];

    let limit = "";
    let payment = 0;
    if (han == 1 && fu <= 25) {
      setErrorMessage("Points Invalid");
    } else if (han <= 5) {
      payment = Math.min(fu * 2 ** (han + 2), 2000);
      if (formData.setting.kiriage == "true" && payment >= 1920) {
        payment = 2000;
      }
      if (payment == 2000) {
        limit = "Mangan";
      }
    } else if (han == 6 || han == 7) {
      payment = 3000;
      limit = "Haneman";
    } else if (han >= 8 && han <= 10) {
      payment = 4000;
      limit = "Baiman";
    } else if (han == 11 || han == 12) {
      payment = 6000;
      limit = "Sanbaiman";
    } else if (han >= 13) {
      payment = 8000;
      limit = "Yakuman";
    }

    const playerList = [
      formData.playerE,
      formData.playerS,
      formData.playerW,
      formData.playerN,
    ];

    const position = ["E", "S", "W", "N"];

    playerList.filter((player) => player !== pointData.houju);

    if (oyaPlayer == pointData.agari) {
      if (pointData.houju == "Tsumo") {
        const earnTotal =
          Math.ceil((payment * 2) / 100) * 100 * 3 +
          formData.honba * formData.setting.honbaPoints +
          formData.kyotaku * 1000;

        const lossTotal =
          Math.ceil((payment * 2) / 100) * 100 +
          (formData.honba * formData.setting.honbaPoints) / 3;

        setPointMessage(`${limit} ${Math.ceil((payment * 2) / 100) * 100} all`);

        playerList.forEach((player: any) => {
          const playerPosition = position[playerList.indexOf(player)];
          const playerMP = "manualP" + playerPosition;
          const playerCP = "currentP" + playerPosition;
          const playerBP = "bonusP" + playerPosition;
          const bonus =
            formData.kyotaku * 1000 +
            formData.honba * formData.setting.honbaPoints;
          const honbaPayment = formData.honba * formData.setting.honbaPoints;
          if (player == pointData.agari) {
            setPointData((prevState: any) => ({
              ...prevState,
              [playerMP]: pointData[playerCP] + earnTotal,
              [playerBP]: bonus,
            }));
          } else {
            setPointData((prevState: any) => ({
              ...prevState,
              [playerMP]: pointData[playerCP] - lossTotal,
              [playerBP]: -honbaPayment / 3,
            }));
          }
        });
      } else {
        const earnTotal =
          Math.ceil((payment * 6) / 100) * 100 +
          formData.honba * formData.setting.honbaPoints +
          formData.kyotaku * 1000;

        const lossTotal =
          Math.ceil((payment * 6) / 100) * 100 +
          formData.honba * formData.setting.honbaPoints;

        setPointMessage(`${limit} ${Math.ceil((payment * 6) / 100) * 100}`);

        playerList.forEach((player: any) => {
          const playerPosition = position[playerList.indexOf(player)];
          const playerMP = "manualP" + playerPosition;
          const playerCP = "currentP" + playerPosition;
          const playerBP = "bonusP" + playerPosition;
          const bonus =
            formData.kyotaku * 1000 +
            formData.honba * formData.setting.honbaPoints;
          const honbaPayment = formData.honba * formData.setting.honbaPoints;
          if (player == pointData.agari) {
            setPointData((prevState: any) => ({
              ...prevState,
              [playerMP]: pointData[playerCP] + earnTotal,
              [playerBP]: bonus,
            }));
          } else if (player == pointData.houju) {
            setPointData((prevState: any) => ({
              ...prevState,
              [playerMP]: pointData[playerCP] - lossTotal,
              [playerBP]: -honbaPayment,
            }));
          } else {
            setPointData((prevState: any) => ({
              ...prevState,
              [playerMP]: pointData[playerCP],
              [playerBP]: 0,
            }));
          }
        });
      }
    } else {
      if (pointData.houju == "Tsumo") {
        const earnTotal =
          Math.ceil((payment * 2) / 100) * 100 +
          Math.ceil(payment / 100) * 100 * 2 +
          formData.honba * formData.setting.honbaPoints +
          formData.kyotaku * 1000;

        const koLossTotal =
          Math.ceil(payment / 100) * 100 +
          (formData.honba * formData.setting.honbaPoints) / 3;
        const oyaLossTotal =
          Math.ceil((payment * 2) / 100) * 100 +
          (formData.honba * formData.setting.honbaPoints) / 3;

        setPointMessage(
          `${limit} ${Math.ceil(payment / 100) * 100} / ${
            Math.ceil((payment * 2) / 100) * 100
          }`
        );

        playerList.forEach((player: any) => {
          const playerPosition = position[playerList.indexOf(player)];
          const playerMP = "manualP" + playerPosition;
          const playerCP = "currentP" + playerPosition;
          const playerBP = "bonusP" + playerPosition;
          const bonus =
            formData.kyotaku * 1000 +
            formData.honba * formData.setting.honbaPoints;
          const honbaPayment = formData.honba * formData.setting.honbaPoints;
          if (player == pointData.agari) {
            setPointData((prevState: any) => ({
              ...prevState,
              [playerMP]: pointData[playerCP] + earnTotal,
              [playerBP]: bonus,
            }));
          } else if (player == oyaPlayer) {
            setPointData((prevState: any) => ({
              ...prevState,
              [playerMP]: pointData[playerCP] - oyaLossTotal,
              [playerBP]: -honbaPayment / 3,
            }));
          } else {
            setPointData((prevState: any) => ({
              ...prevState,
              [playerMP]: pointData[playerCP] - koLossTotal,
              [playerBP]: -honbaPayment / 3,
            }));
          }
        });
      } else {
        const earnTotal =
          Math.ceil((payment * 4) / 100) * 100 +
          formData.honba * formData.setting.honbaPoints +
          formData.kyotaku * 1000;

        const lossTotal =
          Math.ceil((payment * 4) / 100) * 100 +
          formData.honba * formData.setting.honbaPoints;

        setPointMessage(`${limit} ${Math.ceil((payment * 4) / 100) * 100}`);

        playerList.forEach((player: any) => {
          const playerPosition = position[playerList.indexOf(player)];
          const playerMP = "manualP" + playerPosition;
          const playerCP = "currentP" + playerPosition;
          const playerBP = "bonusP" + playerPosition;
          const bonus =
            formData.kyotaku * 1000 +
            formData.honba * formData.setting.honbaPoints;
          const honbaPayment = formData.honba * formData.setting.honbaPoints;
          if (player == pointData.agari) {
            setPointData((prevState: any) => ({
              ...prevState,
              [playerMP]: pointData[playerCP] + earnTotal,
              [playerBP]: bonus,
            }));
          } else if (player == pointData.houju) {
            setPointData((prevState: any) => ({
              ...prevState,
              [playerMP]: pointData[playerCP] - lossTotal,
              [playerBP]: -honbaPayment,
            }));
          } else {
            setPointData((prevState: any) => ({
              ...prevState,
              [playerMP]: pointData[playerCP],
              [playerBP]: 0,
            }));
          }
        });
      }
    }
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

  const updateHandler = (e: any) => {
    e.preventDefault();
    setFormData((prevState: any) => ({
      ...prevState,
      pointsE: pointData.manualPE,
      pointsS: pointData.manualPS,
      pointsW: pointData.manualPW,
      pointsN: pointData.manualPN,
      bonus: [
        pointData.bonusPE,
        pointData.bonusPS,
        pointData.bonusPW,
        pointData.bonusPN,
      ],
      agari: pointData.agari,
    }));
    setPointData((prevState: any) => ({
      ...prevState,
      currentPE: pointData.manualPE,
      currentPS: pointData.manualPS,
      currentPW: pointData.manualPW,
      currentPN: pointData.manualPN,
      agari: "",
      houju: "Tsumo",
      han: 2,
      fu: 30,
    }));
    updatePrisma({ ...formData, id: undefined });
    if (pointData.agari) {
      nextRound();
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

  const selectorHandler = (e: any) => {
    e.preventDefault();
    setSelector(+e.target.value);
  };

  const tileHandler = (e: any) => {
    e.preventDefault();
    const newDoraArr = doraData.map((current, index) => {
      if (index == selector) {
        return e.target.name;
      } else {
        return current;
      }
    });
    if (selector < 4 && e.target.name !== "1d") {
      setSelector(selector + 1);
    }
    setDoraData(newDoraArr);
    setFormData((prevState: any) => ({
      ...prevState,
      dora: newDoraArr,
    }));
  };

  const createTileSelector = (endInt: number, suit: string) => {
    const tileSelector = [];
    for (let i = 1; i < endInt; i++) {
      tileSelector.push(
        <button
          key={i + suit}
          onClick={tileHandler}
          name={i + suit}
          className="w-10"
        >
          <Image
            src={`/resources/img/pai_image/${i}${suit}.png`}
            width={50}
            height={50}
            alt={i + suit}
            style={{ width: "100%", height: "auto" }}
            className="pointer-events-none"
          />
        </button>
      );
    }
    return tileSelector;
  };

  const player = [
    "Tsumo",
    formData.playerE,
    formData.playerS,
    formData.playerW,
    formData.playerN,
  ];

  const houjuOptions = player.map((p) => {
    if (p !== pointData.agari) {
      return (
        <option key={p} value={p}>
          {p}
        </option>
      );
    }
  });

  const applyHandler = (e: any) => {
    e.preventDefault();
    if (formData.final) {
      setErrorMessage("Match Finalized");
      return;
    } else if (!pointData.agari) {
      setErrorMessage("Name not selected");
      return;
    } else {
      setErrorMessage("");
    }

    const position = ["east", "south", "west", "north"];
    const currentOyaPosition = position.findIndex((e) => e == formData.oya);
    const oyaPosition = formData.oya.at(0).toUpperCase();
    const oyaPlayer = formData["player" + oyaPosition];

    if (formData.round == 4 && formData.wind == "east") {
      if (pointData.agari !== oyaPlayer) {
        setFormData((prevState: any) => ({
          ...prevState,
          round: 1,
          wind: "south",
          oya: position[0],
          kyotaku: 0,
          honba: 0,
        }));
      } else {
        setFormData((prevState: any) => ({
          ...prevState,
          honba: prevState.honba + 1,
        }));
      }
    } else {
      if (pointData.agari == oyaPlayer) {
        setFormData((prevState: any) => ({
          ...prevState,
          kyotaku: 0,
          honba: prevState.honba + 1,
        }));
      } else if (pointData.agari !== oyaPlayer) {
        if (formData.round == 4 && formData.wind == "south") {
          setFormData((prevState: any) => ({
            ...prevState,
            final: true,
            kyotaku: 0,
            honba: 0,
          }));
        } else {
          setFormData((prevState: any) => ({
            ...prevState,
            round: Math.min(prevState.round + 1, 4),
            oya: position[Math.min(currentOyaPosition + 1, 3)],
            kyotaku: 0,
            honba: 0,
          }));
        }
      }
    }
    nextRound();
    updateHandler(e);
  };

  const ryukyokuHandler = (e: any) => {
    e.preventDefault();
    const tenpai = [
      formData.tenpaiE,
      formData.tenpaiS,
      formData.tenpaiW,
      formData.tenpaiN,
    ];
    const position = ["east", "south", "west", "north"];
    let oyaTenpai = false;
    switch (formData.oya) {
      case "east":
        if (tenpai[0]) {
          oyaTenpai = true;
        }
        break;
      case "south":
        if (tenpai[1]) {
          oyaTenpai = true;
        }
        break;
      case "west":
        if (tenpai[2]) {
          oyaTenpai = true;
        }
        break;
      case "north":
        if (tenpai[3]) {
          oyaTenpai = true;
        }
        break;
    }
    const currentOyaPosition = position.findIndex((e) => e == formData.oya);
    const tenpaiCount = tenpai.filter((e) => e).length;

    switch (tenpaiCount) {
      case 0:
        tenpai.forEach((value, index) => {
          const pointKey = "currentP" + position[index].at(0)?.toUpperCase();
          const mp = "manualP" + position[index].at(0)?.toUpperCase();
          const formKey = "points" + position[index].at(0)?.toUpperCase();
          setPointData((prevState: any) => ({
            ...prevState,
            [pointKey]: prevState[pointKey],
            [mp]: prevState[pointKey],
          }));
          setFormData((prevState: any) => ({
            ...prevState,
            [formKey]: prevState[formKey],
          }));
        });
        break;
      case 1:
        tenpai.forEach((value, index) => {
          const pointKey = "currentP" + position[index].at(0)?.toUpperCase();
          const mp = "manualP" + position[index].at(0)?.toUpperCase();
          const formKey = "points" + position[index].at(0)?.toUpperCase();
          if (value) {
            setPointData((prevState: any) => ({
              ...prevState,
              [pointKey]: prevState[pointKey] + 3000,
              [mp]: prevState[pointKey] + 3000,
            }));
            setFormData((prevState: any) => ({
              ...prevState,
              [formKey]: prevState[formKey] + 3000,
            }));
          } else {
            setPointData((prevState: any) => ({
              ...prevState,
              [pointKey]: prevState[pointKey] - 1000,
              [mp]: prevState[pointKey] - 1000,
            }));
            setFormData((prevState: any) => ({
              ...prevState,
              [formKey]: prevState[formKey] - 1000,
            }));
          }
        });
        break;
      case 2:
        tenpai.forEach((value, index) => {
          const pointKey = "currentP" + position[index].at(0)?.toUpperCase();
          const mp = "manualP" + position[index].at(0)?.toUpperCase();
          const formKey = "points" + position[index].at(0)?.toUpperCase();
          if (value) {
            setPointData((prevState: any) => ({
              ...prevState,
              [pointKey]: prevState[pointKey] + 1500,
              [mp]: prevState[pointKey] + 1500,
            }));
            setFormData((prevState: any) => ({
              ...prevState,
              [formKey]: prevState[formKey] + 1500,
            }));
          } else {
            setPointData((prevState: any) => ({
              ...prevState,
              [pointKey]: prevState[pointKey] - 1500,
              [mp]: prevState[pointKey] - 1500,
            }));
            setFormData((prevState: any) => ({
              ...prevState,
              [formKey]: prevState[formKey] - 1500,
            }));
          }
        });
        break;
      case 3:
        tenpai.forEach((value, index) => {
          const pointKey = "currentP" + position[index].at(0)?.toUpperCase();
          const mp = "manualP" + position[index].at(0)?.toUpperCase();
          const formKey = "points" + position[index].at(0)?.toUpperCase();
          if (value) {
            setPointData((prevState: any) => ({
              ...prevState,
              [pointKey]: prevState[pointKey] + 1000,
              [mp]: prevState[pointKey] + 1000,
            }));
            setFormData((prevState: any) => ({
              ...prevState,
              [formKey]: prevState[formKey] + 1000,
            }));
          } else {
            setPointData((prevState: any) => ({
              ...prevState,
              [pointKey]: prevState[pointKey] - 3000,
              [mp]: prevState[pointKey] - 3000,
            }));
            setFormData((prevState: any) => ({
              ...prevState,
              [formKey]: prevState[formKey] - 3000,
            }));
          }
        });
        break;
      case 4:
        break;
    }

    setFormData((prevState: any) => ({
      ...prevState,
      agari: "",
    }));

    if (formData.round == 4 && formData.wind == "east") {
      if (!oyaTenpai) {
        setFormData((prevState: any) => ({
          ...prevState,
          round: 1,
          wind: "south",
          honba: prevState.honba + 1,
          oya: position[0],
        }));
      } else {
        setFormData((prevState: any) => ({
          ...prevState,
          honba: prevState.honba + 1,
        }));
      }
    } else {
      if (oyaTenpai) {
        setFormData((prevState: any) => ({
          ...prevState,
          honba: prevState.honba + 1,
        }));
        setErrorMessage("");
      } else if (!oyaTenpai) {
        if (formData.round == 4 && formData.wind == "south") {
          setFormData((prevState: any) => ({
            ...prevState,
            final: true,
          }));
          setErrorMessage("Match Finalized");
          return;
        } else {
          setFormData((prevState: any) => ({
            ...prevState,
            round: Math.min(prevState.round + 1, 4),
            honba: prevState.honba + 1,
            oya: position[Math.min(currentOyaPosition + 1, 3)],
          }));
        }
      }
    }
    nextRound();
  };

  const nextRound = () => {
    const resetData = {
      dora: ["1d", "1d", "1d", "1d", "1d"],
      openRiichiE: false,
      openRiichiS: false,
      openRiichiW: false,
      openRiichiN: false,
      tenpaiE: false,
      tenpaiS: false,
      tenpaiW: false,
      tenpaiN: false,
      riichi: [false, false, false, false],
      waitsE: "",
      waitsS: "",
      waitsW: "",
      waitsN: "",
    };
    setFormData((prevState: any) => ({
      ...prevState,
      ...resetData,
    }));
    setPointData((prevState: any) => ({
      ...prevState,
      bonusPE: 0,
      bonusPS: 0,
      bonusPW: 0,
      bonusPN: 0,
      agari: "",
      houju: "Tsumo",
      han: 2,
      fu: 30,
    }));
    setDoraData(["1d", "1d", "1d", "1d", "1d"]);
    setSelector(0);
    setPointMessage("");
    const waits = document.querySelectorAll(
      "#waitsE, #waitsS, #waitsW, #waitsN"
    );
    waits.forEach((w: any) => {
      w.value = "";
    });
  };

  const penaltyHandler = (e: any) => {
    e.preventDefault();
    setShowPenalty(!showPenalty);
  };

  const resetHandler = (e: any) => {
    e.preventDefault();
    if (
      confirm("Are you sure you want to reset the match? (25,000 points All)")
    ) {
      const resetData = {
        applied: false,
        final: false,
        wind: "east",
        round: 1,
        kyotaku: 0,
        honba: 0,
        oya: "east",
        dora: ["1d", "1d", "1d", "1d", "1d"],
        pointsE: formData.setting.startPoint,
        pointsS: formData.setting.startPoint,
        pointsW: formData.setting.startPoint,
        pointsN: formData.setting.startPoint,
        openRiichiE: false,
        openRiichiS: false,
        openRiichiW: false,
        openRiichiN: false,
        tenpaiE: false,
        tenpaiS: false,
        tenpaiW: false,
        tenpaiN: false,
        riichi: [false, false, false, false],
        waitsE: "",
        waitsS: "",
        waitsW: "",
        waitsN: "",
        bonus: [0, 0, 0, 0],
        chombo: [0, 0, 0, 0],
        late: [0, 0, 0, 0],
      };
      setFormData((prevState: any) => ({
        ...prevState,
        ...resetData,
        t2Data: {
          ...formData.t2Data,
        },
      }));
      setPointData({
        currentPE: formData.setting.startPoint,
        currentPS: formData.setting.startPoint,
        currentPW: formData.setting.startPoint,
        currentPN: formData.setting.startPoint,
        manualPE: formData.setting.startPoint,
        manualPS: formData.setting.startPoint,
        manualPW: formData.setting.startPoint,
        manualPN: formData.setting.startPoint,
        bonusPE: 0,
        bonusPS: 0,
        bonusPW: 0,
        bonusPN: 0,
        agari: "",
        houju: "Tsumo",
        han: 2,
        fu: 30,
      });
      setDoraData(["1d", "1d", "1d", "1d", "1d"]);
      setSelector(0);
      setErrorMessage("");
      setPointMessage("");
      updatePrisma(resetData);
      const waits = document.querySelectorAll(
        "#waitsE, #waitsS, #waitsW, #waitsN"
      );
      waits.forEach((w: any) => {
        w.value = "";
      });
    }
  };

  const applyResult = async () => {
    // try {
    //   const res = await fetch("/api/match", {
    //     method: "POST",
    //     body: JSON.stringify({
    //       id: formData.id,
    //       updateData: { applied: true },
    //     }),
    //   });
    //   const updatedData = await res.json();
    //   // console.log({ "Prisma database updated": updatedData });
    // } catch (error) {
    //   console.log(error);
    // }
    setFormData((prevState: any) => ({
      ...prevState,
      applied: true,
    }));
  };

  // const termHandler = (term: any) => {
  //   // console.log(term);
  //   setFormData((prevState: any) => ({
  //     ...prevState,
  //     term,
  //   }));
  //   setTimeout(() => {
  //     setFormData((prevState: any) => ({
  //       ...prevState,
  //       term: { term: "", definition: "" },
  //     }));
  //   }, 10700);
  // };

  const toggleCollapse = (e: any) => {
    e.preventDefault();
    setIsCollapsed(!isCollapsed);
  };

  useEffect(() => {
    const updateData = {
      ...formData,
      id: undefined,
    };
    updatePrisma(updateData);
    calcBasePoint(
      pointData.han,
      pointData.fu,
      pointData.agari,
      pointData.houju
    );
  }, [formData, pointData.han, pointData.fu, pointData.agari, pointData.houju]);

  const {
    BSON: { ObjectId },
  } = Realm;

  const app = new Realm.App({
    id: process.env.NEXT_PUBLIC_REALM_APP_ID as string,
  });

  useEffect(() => {
    const login = async () => {
      await app.logIn(
        Realm.Credentials.apiKey(process.env.NEXT_PUBLIC_MONGODB_API as string)
      );

      const mongodb = app?.currentUser?.mongoClient("Cluster0");
      const collection: any = mongodb?.db("nLeagueV2").collection("matches");

      const watch: any = await collection.watch({
        ids: [new ObjectId(formData.id)],
      });

      try {
        for await (const change of watch) {
          switch (change.operationType) {
            case "insert": {
              const { documentKey, fullDocument } = change;
              console.log(`new document: ${documentKey}`, fullDocument);
              break;
            }
            case "update": {
              const changeData = await change.updateDescription.updatedFields;
              Object.keys(changeData).forEach((key) => {
                if (key.includes("t2Data.points")) {
                  setT2Alert(true);
                }
              });

              console.log(changeData);
              break;
            }
            case "replace": {
              const { documentKey, fullDocument } = change;
              console.log(`replaced document: ${documentKey}`, fullDocument);
              break;
            }
            case "delete": {
              const { documentKey } = change;
              console.log(`deleted document: ${documentKey}`);
              break;
            }
          }
        }
      } catch (error) {
        console.log(error);
      }
    };

    try {
      login();
    } catch (error) {
      console.log(error);
    }
  }, []);

  return (
    <form className="flex flex-col justify-around items-center relative overflow-x-hidden">
      <div className="text-2xl basis-full py-4 font-bold text-center">
        Match Details
      </div>
      <div
        className="flex flex-col md:gap-6 md:flex-row flex-wrap justify-around"
        id="matchDetails"
      >
        <div className="flex flex-col justify-center items-center md:mx-4 md:gap-4">
          <div className="flex gap-2 md:gap-4 p-4 md:p-0">
            <div className="flex gap-4" id="wind">
              <button
                className={`text-xl md:text-2xl border border-white p-2 rounded-lg ${
                  formData.wind == "east" ? "bg-yellow-600" : ""
                } `}
                name="wind"
                value={"east"}
                onClick={inputHandler}
              >
                EAST
              </button>
              <button
                className={`text-xl md:text-2xl border border-white p-2 rounded-lg ${
                  formData.wind == "south" ? "bg-yellow-600" : ""
                } `}
                name="wind"
                value={"south"}
                onClick={inputHandler}
              >
                SOUTH
              </button>
            </div>
            <div className="flex gap-4 text-xl md:text-2xl p-2">
              <div>Round</div>
              <input
                className="text-black text-center w-16"
                type="number"
                name="round"
                min={1}
                max={4}
                value={formData.round}
                onChange={numInputHandler}
              />
            </div>
          </div>

          <div className="flex gap-4 text-xl md:text-2xl p-2">
            <div className="flex gap-4">
              <div>Kyotaku</div>
              <input
                className="text-black text-center w-14"
                name="kyotaku"
                type="number"
                min={0}
                value={formData.kyotaku}
                onChange={numInputHandler}
              />
            </div>
            <div className="flex gap-4">
              <div>Honba</div>
              <input
                className="text-black text-center w-14"
                name="honba"
                type="number"
                min={0}
                value={formData.honba}
                onChange={numInputHandler}
              />
            </div>
          </div>
        </div>

        <div
          className={`flex flex-col md:flex-row gap-6 overflow-hidden md:overflow-visible transition-all duration-200 md:max-h-fit ${
            isCollapsed ? "max-h-0" : "max-h-[36rem] pt-4"
          }`}
        >
          <div className="flex flex-col">
            <div className="flex space-x-6">
              <div className="w-28">Timestamp</div>
              <div>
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
            <div className="flex space-x-6 py-1">
              <label htmlFor="honbaPoints" className="w-28">
                Honba Points
              </label>
              <select
                className="text-black"
                id="honbaPoints"
                name="honbaPoints"
                value={formData.setting.honbaPoints}
                onChange={numInputHandler}
              >
                <option value={300}>Regular 300</option>
                <option value={1500}>Big Honba 1500</option>
              </select>
            </div>
            <div className="flex space-x-6 py-1">
              <label htmlFor="kiriage" className="w-28">
                Kiriage
              </label>
              <select
                id="kiriage"
                name="kiriage"
                className="text-black"
                value={formData.setting.kiriage}
                onChange={inputHandler}
              >
                <option value="true">On</option>
                <option value="false">Off</option>
              </select>
            </div>
            <div className="flex space-x-6 py-1">
              <label htmlFor="splitTie" className="w-28">
                Split Ties
              </label>
              <select
                id="splitTie"
                name="splitTie"
                className="text-black"
                value={formData.setting.splitTie}
                onChange={inputHandler}
              >
                <option value="true">On</option>
                <option value="false">Off</option>
              </select>
            </div>
            <div className="flex space-x-6 py-1">
              <label htmlFor="week" className="w-28">
                Week
              </label>
              <input
                className="text-black px-2"
                type="number"
                id="week"
                name="week"
                min="1"
                value={formData.week}
                onChange={numInputHandler}
              />
            </div>
            <div className="flex space-x-6 py-1">
              <label htmlFor="game" className="w-28">
                Game
              </label>
              <input
                className="text-black px-2"
                type="number"
                id="game"
                name="game"
                min="1"
                value={formData.game}
                onChange={numInputHandler}
              />
            </div>
            <div className="flex space-x-6 py-1">
              <label htmlFor="date" className="w-28">
                Date
              </label>
              <input
                className="text-black px-2"
                type="text"
                id="date"
                name="date"
                value={formData.date}
                onChange={inputHandler}
              />
            </div>
            <div className="flex space-x-6 py-1">
              <label htmlFor="commentator" className="w-28">
                Commentator
              </label>
              <input
                className="text-black px-2"
                type="text"
                id="commentator"
                name="commentator"
                value={formData.commentator}
                onChange={inputHandler}
              />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex gap-4">
              <div>ID</div>
              <div>{formData.id}</div>
            </div>
            <button
              className={`${
                formData.matchInfoHidden
                  ? "bg-red-700 text-white hover:bg-red-600"
                  : "bg-gray-700 text-gray-400 hover:bg-gray-600"
              }`}
              onClick={toggleHandler}
              name="matchInfoHidden"
            >
              {formData.matchInfoHidden
                ? "Match Info Hidden"
                : "Hide Match Info"}
            </button>
            <button
              className={`${
                formData.playerHidden
                  ? "bg-red-700 text-white hover:bg-red-600"
                  : "bg-gray-700 text-gray-400 hover:bg-gray-600"
              }`}
              onClick={toggleHandler}
              name="playerHidden"
            >
              {formData.playerHidden
                ? "Player Info Hidden"
                : "Hide Player Info"}
            </button>
            <button
              className={`${
                formData.t2Show
                  ? "bg-red-700 text-white hover:bg-red-600"
                  : "bg-gray-700 text-gray-400 hover:bg-gray-600"
              } relative flex justify-center`}
              onClick={t2ToggleHandler}
              name="t2Show"
            >
              <span
                className={`absolute top-1 right-1 flex  justify-center items-center h-4 w-4 ${
                  t2Alert ? "" : "hidden"
                }`}
              >
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-sky-500"></span>
              </span>
              {formData.t2Show ? "T2 Info Showing" : "Show T2 Info"}
            </button>
            <button
              className={`${
                formData.mute
                  ? "bg-red-700 text-white hover:bg-red-600"
                  : "bg-gray-700 text-gray-400 hover:bg-gray-600"
              }`}
              onClick={toggleHandler}
              name="mute"
            >
              {formData.mute ? "Muted" : "Mute"}
            </button>
            <button
              className="bg-gray-700 text-gray-400 hover:bg-gray-600"
              onClick={penaltyHandler}
              name="penalty"
            >
              Penalty
            </button>
            <button
              className="bg-gray-700 text-gray-400 hover:bg-gray-600"
              onClick={resetHandler}
              name="reset"
            >
              Reset Match
            </button>
            <div className="flex gap-2">
              <button
                className="grow bg-[#4900ae] text-white hover:bg-[#4900ff]"
                name="openOverlay"
                onClick={(e) => {
                  e.preventDefault();
                  window.open(`/overlay/${formData.id}`, "_blank");
                }}
              >
                Open Overlay
              </button>

              <button
                className="grow relative bg-[#4900ae] text-white hover:bg-[#4900ff]"
                name="copyURL"
                onClick={(e) => {
                  e.preventDefault();
                  popupHandler();
                  navigator.clipboard.writeText(
                    location.href.replace("edit", "overlay")
                  );
                }}
              >
                Copy URL
                <span
                  className={` w-40 font-white text-center rounded-md px-2 absolute z-10 bg-slate-800 bottom-4 left-0 md:left-10 invisible ${
                    popup ? "fadein" : ""
                  }`}
                >
                  Overlay URL copied
                </span>
              </button>
            </div>
          </div>
        </div>
        <button
          className={`md:hidden w-full flex justify-center my-4 rounded-lg bg-[#4900ff]/30`}
          onClick={toggleCollapse}
        >
          <Image
            src="/resources/img/arrow.png"
            width={20}
            height={20}
            className={`block invert transition ${
              isCollapsed ? "rotate-90" : `-rotate-90`
            }`}
            alt={"arrow"}
          ></Image>
        </button>
      </div>

      <div className="flex flex-col" id="playerInfo">
        <div className="text-2xl font-bold py-4 text-center">Player Info</div>

        <div className="flex flex-col md:flex-row">
          <div className="flex flex-wrap md:flex-col justify-center gap-1">
            <div className="hidden md:flex flex-col md:flex-row justify-around text-center">
              <div className="w-14 mr-12">Oya</div>
              <div className="w-[190px]">Team</div>
              <div className="w-[135px]">Player</div>
              <div className="w-[112px]">Current Points</div>
              <div className="w-[112px]">P/L</div>
              <div className="w-[112px]">Points to Set</div>
              <div className="w-14">Open</div>
              <div className="w-14">Riichi</div>
              <div className="w-14">Tenpai</div>
              <div className="relative w-28 pl-2 flex justify-center items-center gap-2">
                Waits
                <span>
                  <Image
                    src={"/resources/img/question.png"}
                    width={15}
                    height={15}
                    alt="questionmark"
                    className="opacity-70 hover:opacity-100"
                    onMouseEnter={() => setShowHelper(true)}
                    onMouseLeave={() => setShowHelper(false)}
                  />
                </span>
                <div
                  className={`${
                    showHelper ? "visible" : "hidden"
                  } absolute flex flex-col gap-2 bg-[#4b0c13] w-96 p-2 rounded-md bottom-5 left-24`}
                >
                  <div className="text-left">{`Indicate Waits/Dora with consecutive numbers followed by suit letter (ex. 369m)`}</div>
                  <div className="text-left">{`Use * after a number to indicate non-winning tile (ex.3*69m)`}</div>
                </div>
              </div>
            </div>

            <div>
              <div className="flex flex-col md:flex-row gap-1">
                <div className="flex flex-col md:flex-row gap-2 md:gap-1">
                  <div className="flex justify-center md:gap-1">
                    <button
                      className="w-10 mx-2 bg-white text-red-700 text-center font-bold"
                      value={"east"}
                      name="oya"
                      onClick={inputHandler}
                    >
                      {formData.oya == "east" ? "Oya" : ""}
                    </button>
                    <div className="md:w-12 text-center md:text-left">East</div>
                  </div>

                  <div className="flex gap-2 md:gap-1">
                    <select
                      className="text-black"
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
                      className="text-black"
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
                  </div>
                </div>

                <div className="flex gap-1">
                  <div className="bg-blue-50 text-black w-28 text-center pointer-events-none">
                    {pointData.currentPE}
                  </div>
                  <div
                    className={`bg-white w-28 text-center ${
                      plE < 0 ? "text-red-800" : plE > 0 ? "text-green-600" : ""
                    }`}
                    id="plE"
                  >
                    {plE}
                  </div>
                  <input
                    type="number"
                    className="text-black w-28 pl-4 text-center"
                    name="manualPE"
                    id="manualPE"
                    step={100}
                    value={pointData.manualPE}
                    onChange={pointNumInputHandler}
                  />
                </div>

                <div className="flex justify-around gap-1">
                  <div className="flex flex-col justify-center items-center">
                    <label htmlFor="openRiichiE" className="md:hidden">
                      Open
                    </label>
                    <button
                      className="w-6 h-6 md:mx-4 bg-white text-green-800 text-center font-extrabold"
                      name="openRiichiE"
                      id="openRiichiE"
                      onClick={openRiichiHandler}
                    >
                      {formData.openRiichiE ? (
                        <span className="pointer-events-none">&#10003;</span>
                      ) : (
                        ""
                      )}
                    </button>
                  </div>

                  <div className="flex flex-col justify-center items-center">
                    <label htmlFor="riichiE" className="md:hidden">
                      Riichi
                    </label>
                    <button
                      className="w-6 h-6 mx-4 bg-white text-green-800 text-center font-extrabold"
                      name="riichiE"
                      id="riichiE"
                      onClick={riichiHandler}
                    >
                      {formData.riichi[0] ? (
                        <span className="pointer-events-none">&#10003;</span>
                      ) : (
                        ""
                      )}
                    </button>
                  </div>
                  <div className="flex flex-col justify-center items-center">
                    <label htmlFor="tenpaiE" className="md:hidden">
                      Tenpai
                    </label>
                    <button
                      className="w-6 h-full mx-4 bg-white text-green-800 text-center font-extrabold"
                      name="tenpaiE"
                      id="tenpaiE"
                      onClick={toggleHandler}
                    >
                      {formData.tenpaiE ? (
                        <span className="pointer-events-none">&#10003;</span>
                      ) : (
                        ""
                      )}
                    </button>
                  </div>
                </div>
                <div className="w-full flex justify-center p-4 md:p-0">
                  <label htmlFor="waitsE" className="md:hidden">
                    Waits
                  </label>
                  <input
                    type="text"
                    className="w-24 mx-2 bg-white text-black pl-1"
                    name="waitsE"
                    id="waitsE"
                    autoComplete="off"
                    value={formData.waitsE}
                    onChange={waitsHandler}
                  />
                </div>
              </div>
            </div>

            <div>
              <div className="flex flex-col md:flex-row gap-1">
                <div className="flex flex-col md:flex-row gap-2 md:gap-1">
                  <div className="flex justify-center md:gap-1">
                    <button
                      className="w-10 mx-2 bg-white text-red-700 text-center font-bold"
                      value={"south"}
                      name="oya"
                      onClick={inputHandler}
                    >
                      {formData.oya == "south" ? "Oya" : ""}
                    </button>
                    <div className="md:w-12 text-center md:text-left">
                      South
                    </div>
                  </div>

                  <div className="flex gap-2 md:gap-1">
                    <select
                      className="text-black"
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
                      className="text-black"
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
                  </div>
                </div>

                <div className="flex gap-1">
                  <div className="bg-blue-50 text-black w-28 text-center pointer-events-none">
                    {pointData.currentPS}
                  </div>
                  <div
                    className={`bg-white w-28 text-center ${
                      plS < 0 ? "text-red-800" : plS > 0 ? "text-green-600" : ""
                    }`}
                    id="plS"
                  >
                    {plS}
                  </div>
                  <input
                    type="number"
                    className="text-black w-28 pl-4 text-center"
                    name="manualPS"
                    id="manualPS"
                    step={100}
                    value={pointData.manualPS}
                    onChange={pointNumInputHandler}
                  />
                </div>

                <div className="flex justify-around gap-1">
                  <div className="flex flex-col justify-center items-center">
                    <label htmlFor="openRiichiS" className="md:hidden">
                      Open
                    </label>
                    <button
                      className="w-6 h-6 mx-4 bg-white text-green-800 text-center font-extrabold"
                      name="openRiichiS"
                      id="openRiichiS"
                      onClick={openRiichiHandler}
                    >
                      {formData.openRiichiS ? (
                        <span className="pointer-events-none">&#10003;</span>
                      ) : (
                        ""
                      )}
                    </button>
                  </div>

                  <div className="flex flex-col justify-center items-center">
                    <label htmlFor="riichiS" className="md:hidden">
                      Riichi
                    </label>
                    <button
                      className="w-6 h-6 mx-4 bg-white text-green-800 text-center font-extrabold"
                      name="riichiS"
                      id="riichiS"
                      onClick={riichiHandler}
                    >
                      {formData.riichi[1] ? (
                        <span className="pointer-events-none">&#10003;</span>
                      ) : (
                        ""
                      )}
                    </button>
                  </div>
                  <div className="flex flex-col justify-center items-center">
                    <label htmlFor="tenpaiS" className="md:hidden">
                      Tenpai
                    </label>
                    <button
                      className="w-6 h-6 mx-4 bg-white text-green-800 text-center font-extrabold"
                      name="tenpaiS"
                      id="tenpaiS"
                      onClick={toggleHandler}
                    >
                      {formData.tenpaiS ? (
                        <span className="pointer-events-none">&#10003;</span>
                      ) : (
                        ""
                      )}
                    </button>
                  </div>
                </div>

                <div className="w-full flex justify-center p-4 md:p-0">
                  <label htmlFor="waitsS" className="md:hidden">
                    Waits
                  </label>
                  <input
                    type="text"
                    className="w-24 mx-2 bg-white text-black pl-1"
                    name="waitsS"
                    id="waitsS"
                    autoComplete="off"
                    value={formData.waitsS}
                    onChange={waitsHandler}
                  />
                </div>
              </div>
            </div>

            <div>
              <div className="flex flex-col md:flex-row gap-1">
                <div className="flex flex-col md:flex-row gap-2 md:gap-1">
                  <div className="flex justify-center md:gap-1">
                    <button
                      className="w-10 mx-2 bg-white text-red-700 text-center font-bold"
                      value={"west"}
                      name="oya"
                      onClick={inputHandler}
                    >
                      {formData.oya == "west" ? "Oya" : ""}
                    </button>
                    <div className="md:w-12 text-center md:text-left">West</div>
                  </div>

                  <div className="flex gap-2 md:gap-1">
                    <select
                      className="text-black"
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
                      className="text-black"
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
                  </div>
                </div>

                <div className="flex gap-1">
                  <div className="bg-blue-50 text-black w-28 text-center pointer-events-none">
                    {pointData.currentPW}
                  </div>
                  <div
                    className={`bg-white w-28 text-center ${
                      plW < 0 ? "text-red-800" : plW > 0 ? "text-green-600" : ""
                    }`}
                    id="plW"
                  >
                    {plW}
                  </div>
                  <input
                    type="number"
                    className="text-black w-28 pl-4 text-center"
                    name="manualPW"
                    id="manualPW"
                    step={100}
                    value={pointData.manualPW}
                    onChange={pointNumInputHandler}
                  />
                </div>

                <div className="flex justify-around gap-1">
                  <div className="flex flex-col justify-center items-center">
                    <label htmlFor="openRiichiW" className="md:hidden">
                      Open
                    </label>
                    <button
                      className="w-6 h-6 mx-4 bg-white text-green-800 text-center font-extrabold"
                      name="openRiichiW"
                      id="openRiichiW"
                      onClick={openRiichiHandler}
                    >
                      {formData.openRiichiW ? (
                        <span className="pointer-events-none">&#10003;</span>
                      ) : (
                        ""
                      )}
                    </button>
                  </div>

                  <div className="flex flex-col justify-center items-center">
                    <label htmlFor="riichiW" className="md:hidden">
                      Riichi
                    </label>
                    <button
                      className="w-6 h-6 mx-4 bg-white text-green-800 text-center font-extrabold"
                      name="riichiW"
                      id="riichiW"
                      onClick={riichiHandler}
                    >
                      {formData.riichi[2] ? (
                        <span className="pointer-events-none">&#10003;</span>
                      ) : (
                        ""
                      )}
                    </button>
                  </div>
                  <div className="flex flex-col justify-center items-center">
                    <label htmlFor="tenpaiW" className="md:hidden">
                      Tenpai
                    </label>
                    <button
                      className="w-6 h-6 mx-4 bg-white text-green-800 text-center font-extrabold"
                      name="tenpaiW"
                      id="tenpaiW"
                      onClick={toggleHandler}
                    >
                      {formData.tenpaiW ? (
                        <span className="pointer-events-none">&#10003;</span>
                      ) : (
                        ""
                      )}
                    </button>
                  </div>
                </div>

                <div className="w-full flex justify-center p-4 md:p-0">
                  <label htmlFor="waitsW" className="md:hidden">
                    Waits
                  </label>
                  <input
                    type="text"
                    className="w-24 mx-2 bg-white text-black pl-1"
                    name="waitsW"
                    id="waitsW"
                    autoComplete="off"
                    value={formData.waitsW}
                    onChange={waitsHandler}
                  />
                </div>
              </div>
            </div>

            <div>
              <div className="flex flex-col md:flex-row gap-1">
                <div className="flex flex-col md:flex-row gap-2 md:gap-1">
                  <div className="flex justify-center md:gap-1">
                    <button
                      className="w-10 mx-2 bg-white text-red-700 text-center font-bold"
                      value={"north"}
                      name="oya"
                      onClick={inputHandler}
                    >
                      {formData.oya == "north" ? "Oya" : ""}
                    </button>
                    <div className="md:w-12 text-center md:text-left">
                      North
                    </div>
                  </div>

                  <div className="flex gap-2 md:gap-1">
                    <select
                      className="text-black"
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
                      className="text-black"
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
                  </div>
                </div>

                <div className="flex gap-1">
                  <div className="bg-blue-50 text-black w-28 text-center pointer-events-none">
                    {pointData.currentPN}
                  </div>
                  <div
                    className={`bg-white w-28 text-center ${
                      plN < 0 ? "text-red-800" : plN > 0 ? "text-green-600" : ""
                    }`}
                    id="plN"
                  >
                    {plN}
                  </div>
                  <input
                    type="number"
                    className="text-black w-28 pl-4 text-center"
                    name="manualPN"
                    id="manualPN"
                    step={100}
                    value={pointData.manualPN}
                    onChange={pointNumInputHandler}
                  />
                </div>

                <div className="flex justify-around gap-1">
                  <div className="flex flex-col justify-center items-center">
                    <label htmlFor="openRiichiN" className="md:hidden">
                      Open
                    </label>
                    <button
                      className="w-6 h-6 mx-4 bg-white text-green-800 text-center font-extrabold"
                      name="openRiichiN"
                      id="openRiichiN"
                      onClick={openRiichiHandler}
                    >
                      {formData.openRiichiN ? (
                        <span className="pointer-events-none">&#10003;</span>
                      ) : (
                        ""
                      )}
                    </button>
                  </div>

                  <div className="flex flex-col justify-center items-center">
                    <label htmlFor="riichiN" className="md:hidden">
                      Riichi
                    </label>
                    <button
                      className="w-6 h-6 mx-4 bg-white text-green-800 text-center font-extrabold"
                      name="riichiN"
                      id="riichiN"
                      onClick={riichiHandler}
                    >
                      {formData.riichi[3] ? (
                        <span className="pointer-events-none">&#10003;</span>
                      ) : (
                        ""
                      )}
                    </button>
                  </div>
                  <div className="flex flex-col justify-center items-center">
                    <label htmlFor="tenpaiN" className="md:hidden">
                      Tenpai
                    </label>
                    <button
                      className="w-6 h-6 mx-4 bg-white text-green-800 text-center font-extrabold"
                      name="tenpaiN"
                      id="tenpaiN"
                      onClick={toggleHandler}
                    >
                      {formData.tenpaiN ? (
                        <span className="pointer-events-none">&#10003;</span>
                      ) : (
                        ""
                      )}
                    </button>
                  </div>
                </div>

                <div className="w-full flex justify-center p-4 md:p-0">
                  <label htmlFor="waitsN" className="md:hidden">
                    Waits
                  </label>
                  <input
                    type="text"
                    className="w-24 mx-2 bg-white text-black pl-1"
                    name="waitsN"
                    id="waitsN"
                    autoComplete="off"
                    value={formData.waitsN}
                    onChange={waitsHandler}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="w-full flex justify-center items-center lg:pl-4 lg:pt-8">
            <Button onClick={updateHandler} text={"Manual Update"} />
          </div>

          {/* <div className="flex justify-around">
            <Button value={25000} onClick={setPointsAll} />
            <Button value={30000} onClick={setPointsAll} />
            <Button value={35000} onClick={setPointsAll} />
          </div> */}
        </div>
      </div>
      <div className="md:w-1/3 flex justify-center md:justify-start text-xl md:text-2xl py-4 md:pr-28">
        Total Points: {total.toLocaleString()}
      </div>

      <div className="flex flex-col md:flex-row justify-around">
        <div id="doraSetting" className="px-2">
          <div className="text-2xl font-bold text-center p-4">Dora Setting</div>
          <div className="flex gap-2 justify-center">
            <button
              className={`relative w-12 flex flex-col justify-center items-center rounded-sm ${
                selector == 0 ? "outline outline-white outline-offset-2" : ""
              }`}
              name="dora"
              value={0}
              onClick={selectorHandler}
            >
              <span
                className={`absolute -top-3 -right-3 flex  justify-center items-center h-4 w-4 ${
                  doraData[0] == "1d" ? "" : "hidden"
                }`}
              >
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-sky-500"></span>
              </span>
              <div className="pointer-events-none">Dora</div>
              <Image
                src={`/resources/img/pai_image/${doraData[0]}.png`}
                width={50}
                height={50}
                alt="dora"
                style={{ width: "100%", height: "auto" }}
                className="pointer-events-none"
              />
            </button>
            <button
              className={`w-12 flex flex-col justify-center items-center rounded-sm ${
                selector == 1 ? "outline outline-white outline-offset-2" : ""
              }`}
              name="kan1"
              value={1}
              onClick={selectorHandler}
            >
              <div className="pointer-events-none">Kan 1</div>
              <Image
                src={`/resources/img/pai_image/${doraData[1]}.png`}
                width={50}
                height={50}
                alt="dora"
                style={{ width: "100%", height: "auto" }}
                className="pointer-events-none"
              />
            </button>
            <button
              className={`w-12 flex flex-col justify-center items-center rounded-sm ${
                selector == 2 ? "outline outline-white outline-offset-2" : ""
              }`}
              name="kan2"
              value={2}
              onClick={selectorHandler}
            >
              <div className="pointer-events-none">Kan 2</div>
              <Image
                src={`/resources/img/pai_image/${doraData[2]}.png`}
                width={50}
                height={50}
                alt="dora"
                style={{ width: "100%", height: "auto" }}
                className="pointer-events-none"
              />
            </button>
            <button
              className={`w-12 flex flex-col justify-center items-center rounded-sm ${
                selector == 3 ? "outline outline-white outline-offset-2" : ""
              }`}
              name="kan3"
              value={3}
              onClick={selectorHandler}
            >
              <div className="pointer-events-none">Kan 3</div>
              <Image
                src={`/resources/img/pai_image/${doraData[3]}.png`}
                width={50}
                height={50}
                alt="dora"
                style={{ width: "100%", height: "auto" }}
                className="pointer-events-none"
              />
            </button>
            <button
              className={`w-12 flex flex-col justify-center items-center rounded-sm ${
                selector == 4 ? "outline outline-white outline-offset-2" : ""
              }`}
              name="kan4"
              value={4}
              onClick={selectorHandler}
            >
              <div className="pointer-events-none">Kan 4</div>
              <Image
                src={`/resources/img/pai_image/${doraData[4]}.png`}
                width={50}
                height={50}
                alt="dora"
                style={{ width: "100%", height: "auto" }}
                className="pointer-events-none"
              />
            </button>
          </div>
          <div className="flex flex-col items-start py-8" id="tileSelector">
            <div className="flex">
              <div className="flex justify-center items-center w-6">m</div>
              {createTileSelector(10, "m")}
            </div>
            <div className="flex">
              <div className="flex justify-center items-center w-6">p</div>

              {createTileSelector(10, "p")}
            </div>
            <div className="flex">
              <div className="flex justify-center items-center w-6">s</div>

              {createTileSelector(10, "s")}
            </div>
            <div className="flex">
              <div className="flex justify-center items-center w-6">z</div>

              {createTileSelector(8, "z")}
              {createTileSelector(2, "d")}
            </div>
            <div className="flex pl-10">
              {Array.from({ length: 9 }, (_, i) => i + 1).map((number) => (
                <div key={number} className="w-10">
                  {number}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div id="ronTsumo" className="px-2">
          <div className="text-2xl font-bold text-center p-4 mb-4">
            Ron/Tsumo
          </div>
          <div className="flex flex-col gap-4 items-center">
            <div className="flex gap-2">
              <select
                name="agari"
                id="agari"
                className="text-black text-2xl text-center px-1"
                value={pointData.agari}
                onChange={pointDataHandler}
              >
                <option value="" disabled hidden>
                  Select Name
                </option>
                <option value={formData.playerE}>{formData.playerE}</option>
                <option value={formData.playerS}>{formData.playerS}</option>
                <option value={formData.playerW}>{formData.playerW}</option>
                <option value={formData.playerN}>{formData.playerN}</option>
              </select>
              <div className="text-2xl font-extrabold">&larr;</div>
              <select
                name="houju"
                id="houju"
                className="text-black text-2xl text-center"
                value={pointData.houju}
                onChange={pointDataHandler}
              >
                {houjuOptions}
              </select>
            </div>
            <div className="flex justify-center text-2xl gap-2">
              <div className="flex gap-2">
                <div>Han</div>
                <select
                  name="han"
                  id="han"
                  className="text-black pl-2"
                  value={pointData.han}
                  onChange={pointNumInputHandler}
                >
                  <option value={1}>1</option>
                  <option value={2}>2</option>
                  <option value={3}>3</option>
                  <option value={4}>4</option>
                  <option value={5}>5</option>
                  <option value={6}>6</option>
                  <option value={7}>7</option>
                  <option value={8}>8</option>
                  <option value={9}>9</option>
                  <option value={10}>10</option>
                  <option value={11}>11</option>
                  <option value={12}>12</option>
                  <option value={13}>13</option>
                </select>
              </div>
              <div className="flex gap-2">
                <div>Fu</div>
                <select
                  name="fu"
                  id="fu"
                  className="text-black pl-2"
                  value={pointData.fu}
                  onChange={pointNumInputHandler}
                >
                  <option value={20}>20</option>
                  <option value={25}>25</option>
                  <option value={30}>30</option>
                  <option value={40}>40</option>
                  <option value={50}>50</option>
                  <option value={60}>60</option>
                  <option value={70}>70</option>
                  <option value={80}>80</option>
                  <option value={90}>90</option>
                  <option value={100}>100</option>
                  <option value={110}>110</option>
                </select>
              </div>
            </div>
            <div className="flex flex-col gap-6 w-3/4 justify-center items-center">
              <div className="h-inherit text-center pt-2 text-nowrap">
                <span className="text-orange-400 drop-shadow-lg text-2xl">
                  {errorMessage} &#8203;
                </span>
                <span className="text-white text-2xl">
                  {pointMessage} &#8203;
                </span>
              </div>
              <div className="flex w-full flex-col gap-6">
                <Button onClick={applyHandler} text="Apply" />
                <Button onClick={ryukyokuHandler} text="Ryukyoku" />
              </div>
            </div>
          </div>
        </div>

        <Standings
          teamsData={props.teamsData}
          resultsData={props.resultsData}
          formData={formData}
          onToggleHandler={toggleHandler}
          onApplyResult={applyResult}
        />
        <div className={`${showPenalty ? "" : "hidden"}`}>
          <Penalty
            formData={formData}
            chomboHandler={chomboHandler}
            lateHandler={lateHandler}
            penaltyHandler={penaltyHandler}
            table={1}
          />
        </div>
      </div>
    </form>
  );
}
