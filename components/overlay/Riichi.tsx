"use client";
import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import classes from "./Riichi.module.css";
import { Player, PlayerEvent } from "@lottiefiles/react-lottie-player";
import { Howl } from "howler";
import RiichiAnimation from "@/public/resources/vid/RiichiAnimation2.json";
import dynamic from "next/dynamic";
const ReactPlayer = dynamic(() => import("react-player/lazy"), { ssr: false });

export default function Riichi({ overlayData, changeData }: any) {
  // console.log(changeData);
  const [videoUrl, setVideoUrl] = useState(
    "/resources/vid/RiichiAnimationNewNoAudio.webm"
  );
  const [riichiAnimation, setRiichiAnimation] = useState(false);
  const [riichiTeam, setRiichiTeam] = useState(null);
  const riichiRef = useRef<Player>(null);

  const sound = new Howl({ src: ["/resources/se/riichiSE4.mp3"], volume: 0.8 });
  const openRiichi = new Howl({ src: ["/resources/se/openRiichiSE.wav"], volume: 0.8 });

  const animate = () => {
    setRiichiAnimation(true);
    sound.play();
  };

  const reset = () => {
    setRiichiAnimation(false);
    setVideoUrl("/resources/vid/RiichiAnimationNewNoAudio.webm");
  };

  useEffect(() => {
    if (overlayData.mute) {
      sound.mute(true);
      openRiichi.mute(true);
    } else {
      sound.mute(false);
      openRiichi.mute(false);
    }
    if (changeData?.[`riichi.0`]) {
      setRiichiTeam(overlayData.teamE);
      animate();
      if (changeData?.[`openRiichi.0`]) {
        openRiichi.play();
      }
    } else if (changeData?.[`riichi.1`]) {
      setRiichiTeam(overlayData.teamS);
      animate();
      if (changeData?.[`openRiichi.1`]) {
        openRiichi.play();
      }
    } else if (changeData?.[`riichi.2`]) {
      setRiichiTeam(overlayData.teamW);
      animate();
      if (changeData?.[`openRiichi.2`]) {
        openRiichi.play();
      }
    } else if (changeData?.[`riichi.3`]) {
      setRiichiTeam(overlayData.teamN);
      animate();
      if (changeData?.[`openRiichi.3`]) {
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
            className={`absolute -translate-y-16 -translate-x-2 lg:-translate-y-24 ${
              riichiAnimation ? classes.logo : "opacity-0"
            }`}
          />
        ) : (
          ""
        )}

        {/* <Player
          src={RiichiAnimation}
          className={`-translate-y-10 lg:-translate-0 ${classes.riichiAnimation}`}
          ref={riichiRef}
          onEvent={resetHandler}
        /> */}

        <ReactPlayer
          url={videoUrl}
          width={"100%"}
          height={"auto"}
          className={`-translate-y-10 lg:-translate-0 -z-20`}
          onEnded={() => reset()}
          playing={riichiAnimation}
        />
      </div>
    </div>
  );
}
