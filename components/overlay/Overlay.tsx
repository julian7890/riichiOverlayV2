"use client";
// import { pusherClient } from "@/lib/pusher";
import { useEffect, useState } from "react";
import * as Realm from "realm-web";
import Image from "next/image";
import kyotaku from "@/public/resources/img/577959-1k.png";
import honba from "@/public/resources/img/577959-100.png";
import PlayerCard from "./PlayerCard";
import Riichi from "./Riichi";

import referenceImg from "@/public/resources/img/reference2.png";
import SubContainer from "./SubContainer";

const {
  BSON: { ObjectId },
} = Realm;

export default function Overlay(props: any) {
  // const channel = pusherClient.subscribe("nLeague");
  // channel.bind("matchUpdate", function (matchData: any) {
  //   console.log(matchData);
  // });

  const [overlayData, setOverlayData] = useState(props.matchData);
  const [changeData, setChangeData] = useState(null);
  const [result, setResult] = useState(
    props.matchData.isFinals ? props.finalsTeamsData : props.teamsData
  );
  const [logo, setLogo] = useState(1);

  const app = new Realm.App({
    id: process.env.NEXT_PUBLIC_REALM_APP_ID as string,
  });

  // const result = props.teamsData;
  const ranks = result.sort((a: { score: number }, b: { score: number }) => {
    return b.score - a.score;
  });
  // console.log(result);

  const standings = ranks.map((e: { score: any }) => e.score);

  for (let i = 0; i < ranks.length; i++) {
    ranks[i].rank = standings.indexOf(ranks[i].score);
  }

  const doraImg = [];
  for (let i = 0; i < overlayData.dora.length; i++) {
    if (overlayData.dora[i] !== "1d") {
      doraImg.push(
        <div className="fadein opacity-0 w-7 lg:w-14" key={"dora" + i}>
          <Image
            src={`/resources/img/pai_image/${overlayData.dora[i]}.png`}
            width={100}
            height={100}
            style={{ width: "100%", height: "auto" }}
            alt={"dora" + i}
          />
        </div>
      );
    }
  }

  useEffect(() => {
    const logospin = setInterval(() => {
      if (logo == 1) {
        setLogo(2);
      } else {
        setLogo(1);
      }
    }, 30000);
    return () => clearInterval(logospin);
  }, [logo]);

  useEffect(() => {
    const login = async () => {
      await app.logIn(
        Realm.Credentials.apiKey(process.env.NEXT_PUBLIC_MONGODB_API as string)
      );

      const mongodb = app?.currentUser?.mongoClient("Cluster0");
      const collection: any = mongodb?.db("nLeagueV2").collection("matches");

      const watch: any = await collection.watch({
        ids: [new ObjectId(props.matchData.id)],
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
              const changeData = change.updateDescription.updatedFields;

              console.log(changeData);

              setChangeData(changeData);
              setOverlayData(change.fullDocument);

              setTimeout(async () => {
                if (changeData.final == true || changeData.applied == true) {
                  try {
                    const res = await fetch("/api/team", {
                      method: "GET",
                    });
                    const updatedData = await res.json();
                    // console.log(updatedData);

                    setResult(updatedData);
                  } catch (error) {
                    console.log(error);
                  }
                }
              }, 2000);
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
    <div className="h-full overflow-hidden flex flex-col justify-between text-white">
      <div
        id="upperContainer"
        className={`flex justify-between w-full transition-all duration-700 ${
          overlayData.matchInfoHidden ? "fadeup" : ""
        }`}
      >
        {/* bg-gradient-to-b from-[#A9575D] to-[#4B0C13] */}
        <div
          id="matchinfo"
          className="h-fit flex items-center p-2 px-4 m-4 rounded-lg bg-black/50"
        >
          <div
            id="winds"
            className="flex items-center gap-0 lg:gap-2 text-xl lg:text-6xl"
          >
            <div className={`p-1 ${overlayData.final ? "pl-8" : ""}`}>
              {overlayData.final
                ? "FINAL SCORE"
                : overlayData.wind.toUpperCase()}
            </div>
            <div
              id="round"
              className={`${overlayData.final ? "invisible" : ""} p-1`}
            >
              {overlayData.round}
            </div>
          </div>
          <div className="bonus">
            <div id="kyotaku" className="flex items-center p-1">
              <div className="w-28 lg:w-40">
                <Image
                  src={kyotaku}
                  width={300}
                  height={300}
                  alt={"Kyotaku"}
                  className="h-12"
                />
              </div>
              <div className="text-xl lg:text-4xl" id="kyotaku">
                {overlayData.kyotaku}
              </div>
            </div>
            <div id="honba" className="flex items-center p-1">
              <div className="w-28 lg:w-40">
                <Image
                  src={honba}
                  width={300}
                  height={300}
                  alt={"Honba"}
                  className="h-12"
                />
              </div>
              <div className="text-xl lg:text-4xl" id="honba">
                {overlayData.honba}
              </div>
            </div>
          </div>
          <div
            className={`${
              overlayData.final ? "hide" : ""
            } pl-2 lg:pl-5 flex items-center gap-2`}
          >
            {doraImg}
          </div>
          <div
            className={`${
              overlayData.final ? "hide" : ""
            } flex text-xl lg:text-4xl items-center pl-2 lg:pl-5`}
          >
            Dora
          </div>
        </div>

        <div className="relative w-full flex justify-center">
          <SubContainer
            term={overlayData.term?.term}
            definition={overlayData.term?.definition}
            t2Data={overlayData.t2Data}
            t2Show={overlayData.t2Show}
          />
        </div>
        {/* bg-gradient-to-b from-[#A9575D]/80 to-[#4B0C13]/80 */}
        <div className="dateinfo h-fit flex flex-col items-center pr-2 py-3 pt-4 m-4 rounded-lg bg-black/50">
          <div className="session flex">
            <div className="flex flex-col">
              <div id="date" className="flex justify-center items-center">
                <div className="flex items-center w-60 perspective-600">
                  <div className="relative transition transform-style-3d">
                    <div
                      className={`absolute p-4 px-10 top-0 backface-hidden transition duration-1000 ${
                        logo == 1
                          ? "[transform:rotateY(0deg)translateZ(100px)] opacity-100"
                          : "[transform:rotateY(-45deg)translateZ(100px)] opacity-0"
                      }`}
                    >
                      <Image
                        src="/resources/img/nLeagueVertical.png"
                        width={400}
                        height={400}
                        alt="nLeague logo"
                        className="w-auto h-auto"
                        priority
                      />
                    </div>
                    <div
                      className={`p-4 px-10 backface-hidden transition duration-1000 ${
                        logo == 2
                          ? "[transform:rotateY(0deg)translateZ(100px)] opacity-100"
                          : "[transform:rotateY(45deg)translateZ(100px)] opacity-0"
                      }`}
                    >
                      <Image
                        src="/resources/img/riichiCityLogoEN.png"
                        width={400}
                        height={400}
                        alt="Riichi City logo"
                        className="w-auto h-auto"
                        priority
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <div className="text-3xl text-center text-nowrap px-2">
                    N LEAGUE S3
                  </div>
                  {overlayData.isFinals ? (
                    <div className="flex text-lg lg:text-3xl gap-4">
                      <div className="flex items-center">
                        <div>Finals</div>
                      </div>
                      <div className="flex items-center">
                        <div>Game</div>
                        <div
                          id="game"
                          className="text-lg lg:text-3xl text-center px-2"
                        >
                          {overlayData.game}
                        </div>
                      </div>
                    </div>
                  ) : overlayData.week ? (
                    <div className="flex text-lg lg:text-3xl gap-2">
                      <div className="flex items-center">
                        <div>Week</div>
                        <div
                          id="week"
                          className="text-lg lg:text-3xl text-center px-2"
                        >
                          {overlayData.week}
                        </div>
                      </div>
                      <div className="flex items-center">
                        <div>Game</div>
                        <div
                          id="game"
                          className="text-lg lg:text-3xl text-center px-2"
                        >
                          {overlayData.game}
                        </div>
                      </div>
                    </div>
                  ) : (
                    ""
                  )}

                  <div className="text-2xl lg:text-5xl tracking-wide text-center">
                    {overlayData.date}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {overlayData.commentator ? (
            <div>
              <div className="commentator-container flex items-center gap-2 text-lg lg:text-3xl py-2">
                <div className="mic w-4 lg:w-8 h-4 lg:h-8"></div>
                <div id="commentator" className="commentator">
                  {overlayData.commentator}
                </div>
              </div>
            </div>
          ) : (
            ""
          )}
        </div>
      </div>

      <Riichi overlayData={overlayData} changeData={changeData} />

      <div
        id="lowercontainer"
        className={` transition-all duration-700 ${
          overlayData.playerHidden ? "fadedown" : ""
        }`}
      >
        <div className="playerinfo flex justify-around mx-4">
          <PlayerCard
            team={overlayData.teamE}
            name={overlayData.playerE}
            riichi={overlayData.riichi[0]}
            points={overlayData.pointsE}
            waits={overlayData.waitsE}
            standing={overlayData.standing}
            bonus={overlayData.bonus[0]}
            oya={overlayData.oya == "east" ? true : false}
            agari={overlayData.agari ? true : false}
            rankData={ranks.find(
              (team: { team: any }) => team.team == overlayData.teamE
            )}
            chombo={overlayData.chombo[0]}
            late={overlayData.late[0]}
          />
          <PlayerCard
            team={overlayData.teamS}
            name={overlayData.playerS}
            riichi={overlayData.riichi[1]}
            points={overlayData.pointsS}
            waits={overlayData.waitsS}
            standing={overlayData.standing}
            bonus={overlayData.bonus[1]}
            oya={overlayData.oya == "south" ? true : false}
            agari={overlayData.agari ? true : false}
            rankData={ranks.find(
              (team: { team: any }) => team.team == overlayData.teamS
            )}
            chombo={overlayData.chombo[1]}
            late={overlayData.late[1]}
          />
          <PlayerCard
            team={overlayData.teamW}
            name={overlayData.playerW}
            riichi={overlayData.riichi[2]}
            points={overlayData.pointsW}
            waits={overlayData.waitsW}
            standing={overlayData.standing}
            bonus={overlayData.bonus[2]}
            oya={overlayData.oya == "west" ? true : false}
            agari={overlayData.agari ? true : false}
            rankData={ranks.find(
              (team: { team: any }) => team.team == overlayData.teamW
            )}
            chombo={overlayData.chombo[2]}
            late={overlayData.late[2]}
          />
          <PlayerCard
            team={overlayData.teamN}
            name={overlayData.playerN}
            riichi={overlayData.riichi[3]}
            points={overlayData.pointsN}
            waits={overlayData.waitsN}
            standing={overlayData.standing}
            bonus={overlayData.bonus[3]}
            oya={overlayData.oya == "north" ? true : false}
            agari={overlayData.agari ? true : false}
            rankData={ranks.find(
              (team: { team: any }) => team.team == overlayData.teamN
            )}
            chombo={overlayData.chombo[3]}
            late={overlayData.late[3]}
          />
        </div>
      </div>
    </div>
  );
}
