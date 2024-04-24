"use client";
import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import classes from "./Riichi.module.css";
import { Player, PlayerEvent } from "@lottiefiles/react-lottie-player";
import { Howl } from "howler";
import RiichiAnimation from "@/public/resources/vid/RiichiAnimation2.json";

export default function Riichi({ overlayData, changeData }: any) {
  console.log(changeData);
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
    if (changeData?.riichiE) {
      setRiichiTeam(overlayData.teamE);
      animate();
      if (changeData?.openRiichiE) {
        openRiichi.play();
      }
    } else if (changeData?.riichiS) {
      setRiichiTeam(overlayData.teamS);
      animate();
      if (changeData?.openRiichiS) {
        openRiichi.play();
      }
    } else if (changeData?.riichiW) {
      setRiichiTeam(overlayData.teamW);
      animate();
      if (changeData?.openRiichiW) {
        openRiichi.play();
      }
    } else if (changeData?.riichiN) {
      setRiichiTeam(overlayData.teamN);
      animate();
      if (changeData?.openRiichiN) {
        openRiichi.play();
      }
    }
  }, [
    overlayData.riichiE,
    overlayData.riichiS,
    overlayData.riichiW,
    overlayData.riichiN,
  ]);

  return (
    <div className="flex justify-center h-1/2 -translate-y-12">
      {riichiTeam ? (
        <Image
          src={`/resources/img/team_logo/${riichiTeam}.webp`}
          width={400}
          height={400}
          alt="riichiTeam"
          className={`absolute w-1/4 h-auto pt-3 pr-2 ${
            riichiAnimation ? classes.logo : "opacity-0"
          }`}
        />
      ) : (
        ""
      )}

      <Player
        src={RiichiAnimation}
        style={{ width: 1500, height: 600 }}
        className={classes.riichiAnimation}
        ref={riichiRef}
        onEvent={resetHandler}
      />
    </div>
  );
}
