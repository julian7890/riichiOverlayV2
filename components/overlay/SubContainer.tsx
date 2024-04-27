import classes from "./SubContainer.module.css";
import Image from "next/image";

export default function SubContainer({ term, definition, t2Data }: any) {
  return (
    <div
      className={`w-auto h-fit absolute flex items-center p-5 mx-5 rounded-lg bg-gradient-to-b from-[rgba(147,22,107,0.7)] to-[rgba(56,0,59,0.7)] transition duration-700 -translate-y-full ${
        term ? classes.showTable : ""
      } ${t2Data.showInfo && !term ? classes.showT2Info : ""}`}
    >
      <div className="flex flex-col gap-8 justify-center items-center">
        <div className="text-3xl tracking-wide">{term}</div>
        <div className="text-2xl tracking-wider">{definition}</div>
      </div>

      <div className={`${term ? "hidden" : ""}`}>
        <div className={`t2PointsContainer`}>
          <div className="t2matchInfo flex flex-col justify-center text-3xl">
            <div className="flex justify-around items-center">
              <div className="flex justify-center">Table 2 Points</div>
              <div className="t2windRound flex justify-center gap-2 p-4">
                <div id="t2wind" className="t2wind">
                  {t2Data.wind.toUpperCase()}
                </div>
                <div id="t2round" className="t2round">
                  {t2Data.round}
                </div>
              </div>
            </div>
          </div>
          <div className="t2Points flex justify-between gap-8 text-3xl text-center text-nowrap">
            <div className="flex flex-col justify-center items-center">
              <div className="w-24">
                <Image
                  src={`/resources/img/team_logo/${t2Data.teamE}.webp`}
                  width={100}
                  height={100}
                  alt="t2teamElogo"
                  className="w-auto h-auto"
                />
              </div>
              <div id="t2nameE" className="pt-4">
                {t2Data.playerE}{" "}
              </div>
              <div id="t2pointsE">{t2Data.pointsE.toLocaleString()}</div>
            </div>
            <div className="flex flex-col justify-center items-center">
              <div className="w-24">
                <Image
                  src={`/resources/img/team_logo/${t2Data.teamS}.webp`}
                  width={100}
                  height={100}
                  alt="t2teamSlogo"
                  className="w-auto h-auto"
                />
              </div>
              <div id="t2nameS" className="pt-4">
                {t2Data.playerS}{" "}
              </div>
              <div id="t2pointsS">{t2Data.pointsS.toLocaleString()}</div>
            </div>
            <div className="flex flex-col justify-center items-center">
              <div className="w-24">
                <Image
                  src={`/resources/img/team_logo/${t2Data.teamW}.webp`}
                  width={100}
                  height={100}
                  alt="t2teamWlogo"
                  className="w-auto h-auto"
                />
              </div>
              <div id="t2nameW" className="pt-4">
                {t2Data.playerW}{" "}
              </div>
              <div id="t2pointsW">{t2Data.pointsW.toLocaleString()}</div>
            </div>
            <div className="flex flex-col justify-center items-center">
              <div className="w-24">
                <Image
                  src={`/resources/img/team_logo/${t2Data.teamN}.webp`}
                  width={100}
                  height={100}
                  alt="t2teamNlogo"
                  className="w-auto h-auto"
                />
              </div>
              <div id="t2nameN" className="pt-4">
                {t2Data.playerN}{" "}
              </div>
              <div id="t2pointsN">{t2Data.pointsN.toLocaleString()}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
