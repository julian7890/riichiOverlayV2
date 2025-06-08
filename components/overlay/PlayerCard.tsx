import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function PlayerCard(props: any) {
  const [points, setPoints] = useState(props.points);
  const [pL, setPL] = useState(0);
  const [animationRunning, setAnimationRunning] = useState(false);
  const [currentPoints, setCurrentPoints] = useState(props.points);

  const pLRef = useRef<HTMLDivElement>(null);
  const bonusRef = useRef<HTMLDivElement>(null);
  const bonus = useRef(props.bonus);
  const agari = useRef(false);
  const pageRender = useRef(false);

  const waits: any = [];

  const formatWaits = (tileString: any) => {
    if (!tileString) return [];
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
            if (lastTile && !lastTile.includes("(f)")) {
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

  const waitsData = formatWaits(props.waits);

  for (let w of waitsData) {
    waits.push(
      <Image
        src={`/resources/img/pai_image/${w}.png`}
        width={50}
        height={50}
        alt={`${w}`}
        className="w-10 h-auto waits"
        key={`waitsE + ${w}`}
      />
    );
  }

  const numAnimation = (start: number, end: number, duration: number) => {
    setCurrentPoints(end);
    setAnimationRunning(true);
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setPoints(Math.floor(progress * (end - start) + start));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setAnimationRunning(false);
      }
    };
    window.requestAnimationFrame(step);
    window.cancelAnimationFrame;
  };

  const ranksConverter = (index: number) => {
    switch (index) {
      case 0:
        return "1st";
      case 1:
        return "2nd";
      case 2:
        return "3rd";
      case 3:
        return "4th";
      case 4:
        return "5th";
      case 5:
        return "6th";
      case 6:
        return "7th";
      case 7:
        return "8th";
    }
  };

  useEffect(() => {
    const timeoutIds: NodeJS.Timeout[] = [];

    bonus.current = 0;
    agari.current = props.agari;

    if (agari.current) {
      bonus.current = props.bonus;
      setPL(props.points - currentPoints - bonus.current);
    } else {
      setPL(props.points - currentPoints);
    }

    if (pageRender.current) {
      if (!waits.length) {
        timeoutIds.push(
          setTimeout(() => {
            pLRef.current?.classList.remove("fadeleft");
            timeoutIds.push(
              setTimeout(() => {
                bonusRef.current?.classList.remove("fadeleft");
              }, 500)
            );
          }, 500)
        );
      }
      timeoutIds.push(
        setTimeout(() => {
          pLRef.current?.classList.add("fadedown");
          bonusRef.current?.classList.add("fadedownxl");
          timeoutIds.push(
            setTimeout(() => {
              numAnimation(currentPoints, props.points, 1000);
            }, 100)
          );
        }, 4000)
      );
      timeoutIds.push(
        setTimeout(() => {
          pLRef.current?.classList.add("fadeleft");
          pLRef.current?.classList.remove("fadedown");
          bonusRef.current?.classList.add("fadeleft");
          bonusRef.current?.classList.remove("fadedownxl");
          bonus.current = 0;
          agari.current = false;
          setPL(0);
        }, 4200)
      );

      return () => {
        timeoutIds.forEach((id) => clearTimeout(id));
      };
    }

    pageRender.current = true;
  }, [props.points]);

  return (
    <div className="card flex flex-col items-center p-1 lg:p-2">
      <div className={`w-fit flex justify-start items-end oyaBorder py-1`}>
        {/* rounded-xl translate-x-3 bg-white */}
        {/* <div className="pic z-10 overflow-hidden flex relative justify-center items-center w-15 lg:w-36 h-20 lg:h-52">
          <Image
            width={208}
            height={208}
            className={`bgpic w-auto h-auto z-0 transition-all duration-700 ${
              props.standing ? "!opacity-20" : ""
            } ${props.team.replaceAll(" ", "").toLowerCase()}`}
            src={`/resources/img/team_logo/${props.team}.webp`}
            alt={`${props.team}bg`}
            priority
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
          <Image
            src={`/resources/img/team_logo/${props.team}.webp`}
            width={260}
            height={260}
            className={`teampic h-auto w-auto transition-all duration-700 ${
              props.standing ? "" : "faderight"
            }`}
            alt={props.team + "logo"}
          />
        </div> */}
        <div className="infoContainer">
          <div className={`info relative flex flex-col w-36 lg:w-[19rem]`}>
            <div className="absolute flex gap-2 top-10 left-2 text-3xl text-red-500">
              <div>
                {props.chombo > 1 ? (
                  <div>C{props.chombo}</div>
                ) : props.chombo ? (
                  <div>C</div>
                ) : (
                  ""
                )}
              </div>
              <div>
                {props.late > 1 ? (
                  <div>L{props.late}</div>
                ) : props.late ? (
                  <div>L</div>
                ) : (
                  ""
                )}
              </div>
            </div>
            <div className={`waitsPL relative`}>
              <div
                className={`flex flex-col absolute -bottom-16 ${
                  props.riichi ? "lg:-bottom-20" : "lg:-bottom-32"
                } w-full h-36 lg:h-72 ml-4 overflow-hidden`}
              >
                <div
                  className={`w-full h-10 lg:h-20 flex justify-end items-center text-xl lg:text-[3.5rem] pr-16 tracking-wider transition duration-300 fadeleft ${
                    bonus.current > 0 ? "text-green-500" : "text-red-700"
                  } ${bonus.current == 0 ? "opacity-0" : ""}`}
                  ref={bonusRef}
                >
                  {bonus.current > 0 ? (
                    <div className="flex">
                      <div className="-translate-y-1">+</div>
                      <div>{bonus.current}</div>
                    </div>
                  ) : (
                    <div>{bonus.current}</div>
                  )}
                </div>
                <div
                  className={`w-full h-10 lg:h-20 flex justify-end items-center text-xl lg:text-[3.5rem] pr-8 lg:pr-16 pb-2 tracking-wider transition duration-300 fadeleft ${
                    pL > 0 ? "text-green-500" : "text-red-700"
                  } ${pL == 0 ? "opacity-0" : ""}`}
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
              <div className="overflow-hidden">
                <div
                  className={`h-10 lg:h-20 flex items-center gap-4 pl-6 pr-1 transition duration=300 ${
                    props.standing ? "fadeleft" : ""
                  } ${
                    waitsData[0]
                      ? "bg-gradient-to-r from-gray-800 to-transparent"
                      : "fadeleft"
                  }`}
                >
                  <div
                    className={`${
                      waitsData[0] ? "opacity-100" : "opacity-0"
                    } transition duration-300 text-xl`}
                  >
                    Waits
                  </div>
                  <div className="marqueeContainer overflow-hidden">
                    <div
                      className={`waitsContainer min-w-max flex gap-2 ${
                        waitsData.length > 4 ? "marquee" : ""
                      }`}
                    >
                      {waits}
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={`riichiMarker w-28 lg:w-80 ${
                  props.riichi ? "" : "riichi"
                } transition-all duration-200`}
              >
                <Image
                  src="/resources/img/577959-1k.png"
                  width={300}
                  height={200}
                  alt="riichi"
                  className="w-40 lg:w-80 h-auto"
                  priority
                />
              </div>
            </div>

            <div
              className={`namePointContainer overflow-hidden rounded-md ${
                props.team.replaceAll(" ", "").toLowerCase() + "bg"
              }
              ${
                props.oya
                  ? "outline outline-1 lg:outline-4 outline-red-600 rounded-lg"
                  : ""
              }
              `}
            >
              <div
                className={`transition duration-300 ${
                  props.standing ? "fadedown" : ""
                }`}
              >
                <div className={`nameContainer flex justify-center`}>
                  <div className="playername text-2xl lg:text-5xl px-8 pl-12 lg:pt-2 text-nowrap whitespace-nowrap">
                    {props.name}
                  </div>
                </div>
                <div className={`pointContainer transition`}>
                  <div
                    className={`points text-lg lg:text-[3.5rem] leading-tight tracking-wider flex justify-center px-8 pl-12`}
                  >
                    {/* {props.points.toLocaleString()} */}
                    {points.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
            <div
              className={`standing  w-full flex flex-col lg:gap-5 justify-center items-center absolute bottom-0 lg:bottom-auto overflow-hidden`}
            >
              <div
                className={`rank flex justify-center text-xl lg:text-5xl w-full lg:py-4 bg-gradient-to-r from-gray-800 to-transparent transition duration-300 ${
                  props.standing ? "" : "fadeleft"
                }`}
              >
                {ranksConverter(props.rankData.rank)}
                {props.rankData.rank - props.rankData.newRank < 0 ? (
                  <div className="text-red-700">&#9660;</div>
                ) : props.rankData.rank - props.rankData.newRank > 0 ? (
                  <div className="text-green-700">&#9650;</div>
                ) : (
                  ""
                )}
              </div>
              <div
                className={`rankPoints tracking-wider text-center transition duration-300 ${
                  props.standing ? "" : "fadedown"
                }`}
              >
                <div
                  className={`gain text-lg lg:text-4xl flex justify-center ${
                    props.rankData.gain ? "delay-100" : "fadeup"
                  } ${
                    props.rankData.gain > 0
                      ? "text-green-700"
                      : props.rankData.gain < 0
                      ? "text-red-700"
                      : ""
                  }`}
                >
                  {props.rankData.gain > 0 ? (
                    <div className="-translate-y-1">+</div>
                  ) : (
                    ""
                  )}
                  {props.rankData.gain}
                </div>
                <div
                  className={`text-xl lg:text-5xl transition  ${
                    props.rankData.gain ? "translate-x-0" : "-translate-y-5"
                  } `}
                >
                  {props.rankData.score.toFixed(1)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
