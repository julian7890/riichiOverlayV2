import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function PlayerCard(props: any) {
  const [points, setPoints] = useState(props.points);
  const [pL, setPL] = useState(0);

  const pLRef = useRef<HTMLDivElement>(null);
  const bonusRef = useRef<HTMLDivElement>(null);
  const pageRender = useRef(false);

  const waits: any = [];

  for (let w of props.waits) {
    waits.push(
      <Image
        src={`/resources/img/pai_image/${w}.png`}
        width={50}
        height={50}
        alt={`${w}`}
        className="w-10 h-auto"
        key={`waitsE + ${w}`}
      />
    );
  }

  const numAnimation = (start: number, end: number, duration: number) => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setPoints(Math.floor(progress * (end - start) + start));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
    window.cancelAnimationFrame;
  };

  useEffect(() => {
    setPL(props.points - points);
    if (pageRender.current) {
      setTimeout(() => {
        pLRef.current?.classList.remove("fadeleft");
        bonusRef.current?.classList.remove("fadeleft");
      }, 1000);
      setTimeout(() => {
        pLRef.current?.classList.add("fadedown");
        setTimeout(() => {
          numAnimation(points, props.points, 1000);
        }, 100);
      }, 3000);
      setTimeout(() => {
        pLRef.current?.classList.add("fadeleft");
        pLRef.current?.classList.remove("fadedown");
      }, 7000);
    }
    pageRender.current = true;
  }, [props.points]);

  return (
    <div className="card flex flex-col items-center p-2">
      <div
        className={`riichiMarker w-80 ${
          props.riichi ? "" : "riichi"
        } transition-all duration-200`}
      >
        <img src="/resources/img/577959-1k.png" alt="riichi" />
      </div>
      <div
        className={`w-fit flex justify-start items-end oyaBorder py-1 ${
          props.oya ? "outline outline-4 outline-red-600 rounded-lg" : ""
        }`}
      >
        <div className="pic overflow-hidden flex relative justify-center items-center bg-white w-40 h-52 rounded-xl translate-x-3">
          <img
            className={`bgpic z-0 transition-all duration-700 ${
              props.standing ? "!opacity-20" : ""
            } ${props.team.replaceAll(" ", "").toLowerCase()}`}
            src={`/resources/img/team_logo/${props.team}.webp`}
          />
          <Image
            src={`/resources/img/team_photo/${props.name}.png`}
            width={300}
            height={300}
            className={`w-auto h-auto z-10 relative object-contain scale-110 transition-all duration-700 ${
              props.standing ? "fadeleft" : ""
            }`}
            alt={props.name}
            priority
          />
          <img
            src={`/resources/img/team_logo/${props.team}.webp`}
            className={`teampic transition-all duration-700 ${
              props.standing ? "" : "faderight"
            }`}
            alt={props.team + "logo"}
          />
        </div>
        <div className="infoContainer">
          <div className={`info flex flex-col w-[19rem]`}>
            <div
              className={`waitsPL relative ${props.standing ? "fadedown" : ""}`}
            >
              <div className="absolute -bottom-32 w-full h-72 ml-4 overflow-hidden">
                <div
                  className={`w-full h-20 flex justify-end items-center text-[3.5rem] pr-16 tracking-wider transition duration-300 fadeleft
                    text-green-500 
                  `}
                  ref={bonusRef}
                >
                  {props.kyotaku * 1000}
                </div>
                <div
                  className={`w-full h-20 flex justify-end items-center text-[3.5rem] pr-16 tracking-wider transition duration-300 fadeleft ${
                    pL > 0 ? "text-green-500" : "text-red-700"
                  }`}
                  ref={pLRef}
                >
                  {pL > 0 ? (
                    <div className="flex">
                      <div className="-translate-y-1">+</div>
                      <div>{pL}</div>
                    </div>
                  ) : (
                    <div>{pL}</div>
                  )}
                </div>
              </div>
              <div
                className={`h-20 flex items-center gap-4 pl-6 pr-1 ${
                  props.waits[0]
                    ? "bg-gradient-to-r from-gray-800 to-transparent"
                    : "opacity-0"
                }`}
              >
                <div className={`${props.waits[0] ? "" : "opacity-0"} text-xl`}>
                  Waits
                </div>
                <div className="marqueeContainer overflow-hidden">
                  <div
                    className={`waitsContainer min-w-max flex gap-2 ${
                      props.waits.length > 4 ? "marquee" : ""
                    }`}
                  >
                    {waits}
                  </div>
                </div>
              </div>
            </div>
            <div
              className={`namePointContainer overflow-hidden ${
                props.team.replaceAll(" ", "").toLowerCase() + "bg"
              }`}
            >
              <div
                className={`transition duration-150 ${
                  props.standing ? "fadedown" : ""
                }`}
              >
                <div className={`nameContainer flex justify-center`}>
                  <div className="playername text-5xl px-8 pl-12 pt-2 text-nowrap">
                    {props.name}
                  </div>
                </div>
                <div className={`pointContainer transition`}>
                  <div
                    className={`points text-[3.5rem] leading-tight tracking-wider flex justify-center px-8 pl-12`}
                  >
                    {/* {props.points.toLocaleString()} */}
                    {points.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={`standing ${props.standing ? "" : "opacity-0"}`}>
            <div className="rank">
              {/* <%= rankData ? rankData.find(item => item.team ===
                    teamE.team).rank : '' %> */}
            </div>
            <div className="rankPoints">
              {/* <%= rankData ? rankData.find(item => item.team ===
                    teamE.team).points : '' %> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
