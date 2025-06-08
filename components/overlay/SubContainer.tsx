import { dividerClasses } from "@mui/material";
import classes from "./SubContainer.module.css";
import Image from "next/image";

export default function SubContainer({
  term,
  definition,
  t2Data,
  t2Show,
}: any) {
  return (
    // bg-gradient-to-b from-[#A9575D] to-[#4B0C13]
    <div
      className={`w-auto h-fit absolute flex items-center p-5 mx-5 rounded-lg bg-black/50  transition duration-700 -translate-y-full ${
        term ? classes.showTable : ""
      } ${t2Show && !term ? classes.showT2Info : ""}`}
    >
      <div className="flex flex-col gap-8 justify-center items-center">
        <div className="text-3xl tracking-wide">{term}</div>
        <div className="text-2xl tracking-wider">{definition}</div>
      </div>

      {/* <div className={`${term ? "hidden" : ""}`}>
        <div className={`t2PointsContainer`}>
          <div className="t2matchInfo flex flex-col justify-center text-3xl">
            <div className="flex justify-center gap-8 items-center">
              <div className="flex justify-center">Table 2 Points</div>
              <div className="t2windRound flex justify-center p-4">
                {t2Data.applied ? (
                  <div>FINAL SCORE</div>
                ) : (
                  <div className="flex justify-center gap-2">
                    <div id="t2wind" className="t2wind">
                      {t2Data.wind.toUpperCase()}
                    </div>
                    <div id="t2round" className="t2round">
                      {t2Data.round}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="t2Points grid grid-cols-4 gap-8 text-3xl text-center text-nowrap">
            <div className="flex flex-col justify-center items-center">
              <div className="w-24">
                <Image
                  src={`/resources/img/team_logo/${t2Data.teamE}.webp`}
                  width={100}
                  height={100}
                  alt="t2teamElogo"
                  className="w-auto h-auto"
                  loading="eager"
                />
              </div>
              <div id="t2nameE" className="pt-4">
                {t2Data.playerE}{" "}
              </div>
              <div id="t2pointsE">
                {parseFloat(t2Data.pointsE)
                  ? parseFloat(t2Data.pointsE).toLocaleString()
                  : 0}
              </div>
            </div>
            <div className="flex flex-col justify-center items-center">
              <div className="w-24">
                <Image
                  src={`/resources/img/team_logo/${t2Data.teamS}.webp`}
                  width={100}
                  height={100}
                  alt="t2teamSlogo"
                  className="w-auto h-auto"
                  loading="eager"
                />
              </div>
              <div id="t2nameS" className="pt-4">
                {t2Data.playerS}{" "}
              </div>
              <div id="t2pointsS">
                {" "}
                {parseFloat(t2Data.pointsS)
                  ? parseFloat(t2Data.pointsS).toLocaleString()
                  : 0}
              </div>
            </div>
            <div className="flex flex-col justify-center items-center">
              <div className="w-24">
                <Image
                  src={`/resources/img/team_logo/${t2Data.teamW}.webp`}
                  width={100}
                  height={100}
                  alt="t2teamWlogo"
                  className="w-auto h-auto"
                  loading="eager"
                />
              </div>
              <div id="t2nameW" className="pt-4">
                {t2Data.playerW}{" "}
              </div>
              <div id="t2pointsW">
                {" "}
                {parseFloat(t2Data.pointsW)
                  ? parseFloat(t2Data.pointsW).toLocaleString()
                  : 0}
              </div>
            </div>
            <div className="flex flex-col justify-center items-center">
              <div className="w-24">
                <Image
                  src={`/resources/img/team_logo/${t2Data.teamN}.webp`}
                  width={100}
                  height={100}
                  alt="t2teamNlogo"
                  className="w-auto h-auto"
                  loading="eager"
                />
              </div>
              <div id="t2nameN" className="pt-4">
                {t2Data.playerN}{" "}
              </div>
              <div id="t2pointsN">
                {" "}
                {parseFloat(t2Data.pointsN)
                  ? parseFloat(t2Data.pointsN).toLocaleString()
                  : 0}
              </div>
            </div>
          </div>
        </div>
      </div> */}
    </div>
  );
}
