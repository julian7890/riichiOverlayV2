"use client";
import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import classes from "./Riichi.module.css";
import { Player, PlayerEvent } from "@lottiefiles/react-lottie-player";
import { Howl } from "howler";
import RiichiAnimation from "@/public/resources/vid/RiichiAnimation2.json";

export default function Riichi({ overlayData, changeData }: any) {
  // console.log(changeData);
  const [riichiAnimation, setRiichiAnimation] = useState(false);
  const [riichiTeam, setRiichiTeam] = useState(null);
  const riichiRef = useRef<Player>(null);

  const sound = new Howl({ src: ["/resources/se/riichiSE3.mp3"] });
  const openRiichi = new Howl({ src: ["/resources/se/openRiichiSE.wav"] });

  const resetHandler = (e: PlayerEvent) => {
    if (e == "complete") {
      setRiichiAnimation(false);
    }
  };

  const animate = () => {
    setRiichiAnimation(true);
    riichiRef.current!.play();
    sound.play();
  };

  useEffect(() => {
    if (changeData?.[`riichi.0`]) {
      setRiichiTeam(overlayData.teamE);
      animate();
      if (changeData?.openRiichiE) {
        openRiichi.play();
      }
    } else if (changeData?.[`riichi.1`]) {
      setRiichiTeam(overlayData.teamS);
      animate();
      if (changeData?.openRiichiS) {
        openRiichi.play();
      }
    } else if (changeData?.[`riichi.2`]) {
      setRiichiTeam(overlayData.teamW);
      animate();
      if (changeData?.openRiichiW) {
        openRiichi.play();
      }
    } else if (changeData?.[`riichi.3`]) {
      setRiichiTeam(overlayData.teamN);
      animate();
      if (changeData?.openRiichiN) {
        openRiichi.play();
      }
    }
  }, [overlayData.riichi]);

  return (
    <div className="flex justify-center items-center h-1/5 lg:h-1/2">
      <div className="w-3/5 relative flex justify-center items-center">
        {riichiTeam ? (
          <Image
            src={`/resources/img/team_logo/${riichiTeam}.webp`}
            width={400}
            height={400}
            alt="riichiTeam"
            className={`absolute -translate-y-16 lg:-translate-y-24 ${
              riichiAnimation ? classes.logo : "opacity-0"
            }`}
          />
        ) : (
          ""
        )}

        <Player
          src={RiichiAnimation}
          className={`-translate-y-10 lg:-translate-0 ${classes.riichiAnimation}`}
          ref={riichiRef}
          onEvent={resetHandler}
        />
      </div>
    </div>
  );
}
