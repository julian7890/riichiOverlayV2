"use client";

import { useEffect, useState } from "react";
import * as Realm from "realm-web";
import CommentatorStandings from "@/components/match/CommentatorStandings";

const {
  BSON: { ObjectId },
} = Realm;

export default function CurrentPoints({ matchData, teamsData }: any) {
  const [formData, setFormData] = useState(matchData);
  const [changeData, setChangeData] = useState(null);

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
        ids: [new ObjectId(matchData.id)],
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

              console.log(changeData);
              setFormData(change.fullDocument);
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
    <div>
      <CommentatorStandings teamsData={teamsData} formData={formData} />
      <div className="flex flex-col items-center justify-center">
        <div className="text-2xl font-bold">CurrentPoints</div>
        <div className="flex justify-around gap-4">
          <div className="flex flex-col justify-center items-center">
            <div className="text-xl font-bold">Table 1</div>
            <div className="flex justify-center gap-2 p-2">
              <div>{formData.wind.toUpperCase()}</div>
              <div>{formData.round}</div>
            </div>
            <div className="grid grid-cols-4 text-center border-t border-l bg-white text-black border-white [&>*]:border-r [&>*]:border-b [&>*]:border-gray-400 [&>*]:p-1 [&>*]:flex [&>*]:items-center [&>*]:justify-center">
              <div className="col-start-1 bg-slate-600 text-white"></div>
              <div className="col-start-2 bg-slate-600 text-white font-bold">
                Team
              </div>
              <div className="col-start-3 bg-slate-600 text-white font-bold">
                Player
              </div>
              <div className="col-start-4 bg-slate-600 text-white font-bold">
                Points
              </div>
              <div className="col-start-1">East</div>
              <div>{formData.teamE}</div>
              <div className="flex">
                {formData.playerE}
                <div className="flex text-red-700 font-bold">
                  {formData.chombo[0] > 1 ? (
                    <div>&copy;{formData.chombo[0]}</div>
                  ) : formData.chombo[0] ? (
                    <div>&copy;</div>
                  ) : (
                    ""
                  )}
                  {formData.late[0] > 1 ? (
                    <div>L{formData.late[0]}</div>
                  ) : formData.late[0] ? (
                    <div>L</div>
                  ) : (
                    ""
                  )}
                </div>
              </div>
              <div>{formData.pointsE}</div>
              <div className="col-start-1">South</div>
              <div>{formData.teamS}</div>
              <div className="flex">
                {formData.playerS}
                <div className="flex text-red-700 font-bold">
                  {formData.chombo[1] > 1 ? (
                    <div>&copy;{formData.chombo[1]}</div>
                  ) : formData.chombo[1] ? (
                    <div>&copy;</div>
                  ) : (
                    ""
                  )}
                  {formData.late[1] > 1 ? (
                    <div>L{formData.late[1]}</div>
                  ) : formData.late[1] ? (
                    <div>L</div>
                  ) : (
                    ""
                  )}
                </div>
              </div>
              <div>{formData.pointsS}</div>
              <div className="col-start-1">West</div>
              <div>{formData.teamW}</div>
              <div className="flex">
                {formData.playerW}
                <div className="flex text-red-700 font-bold">
                  {formData.chombo[2] > 1 ? (
                    <div>&copy;{formData.chombo[2]}</div>
                  ) : formData.chombo[2] ? (
                    <div>&copy;</div>
                  ) : (
                    ""
                  )}
                  {formData.late[2] > 1 ? (
                    <div>L{formData.late[2]}</div>
                  ) : formData.late[2] ? (
                    <div>L</div>
                  ) : (
                    ""
                  )}
                </div>
              </div>
              <div>{formData.pointsW}</div>
              <div className="col-start-1">North</div>
              <div>{formData.teamN}</div>
              <div className="flex">
                {formData.playerN}
                <div className="flex text-red-700 font-bold">
                  {formData.chombo[3] > 1 ? (
                    <div>&copy;{formData.chombo[3]}</div>
                  ) : formData.chombo[3] ? (
                    <div>&copy;</div>
                  ) : (
                    ""
                  )}
                  {formData.late[3] > 1 ? (
                    <div>L{formData.late[3]}</div>
                  ) : formData.late[3] ? (
                    <div>L</div>
                  ) : (
                    ""
                  )}
                </div>
              </div>
              <div>{formData.pointsN}</div>
            </div>
          </div>
          <div className="flex flex-col justify-center items-center">
            <div className="text-xl font-bold">Table 2</div>
            <div className="flex justify-center gap-2 p-2">
              <div>{formData.t2Data.wind.toUpperCase()}</div>
              <div>{formData.t2Data.round}</div>
            </div>
            <div className="grid grid-cols-4 text-center border-t border-l bg-white text-black border-white [&>*]:border-r [&>*]:border-b [&>*]:border-gray-400 [&>*]:p-1 [&>*]:flex [&>*]:items-center [&>*]:justify-center">
              <div className="col-start-1 bg-slate-600 text-white font-bold"></div>
              <div className="col-start-2 bg-slate-600 text-white font-bold">
                Team
              </div>
              <div className="col-start-3 bg-slate-600 text-white font-bold">
                Player
              </div>
              <div className="col-start-4 bg-slate-600 text-white font-bold">
                Points
              </div>
              <div className="col-start-1">East</div>
              <div>{formData.t2Data.teamE}</div>
              <div className="flex">
                {formData.t2Data.playerE}
                <div className="flex text-red-700 font-bold">
                  {formData.t2Data.chombo[0] > 1 ? (
                    <div>&copy;{formData.t2Data.chombo[0]}</div>
                  ) : formData.t2Data.chombo[0] ? (
                    <div>&copy;</div>
                  ) : (
                    ""
                  )}
                  {formData.t2Data.late[0] > 1 ? (
                    <div>L{formData.t2Data.late[0]}</div>
                  ) : formData.t2Data.late[0] ? (
                    <div>L</div>
                  ) : (
                    ""
                  )}
                </div>
              </div>
              <div>{formData.t2Data.pointsE}</div>
              <div className="col-start-1">South</div>
              <div>{formData.t2Data.teamS}</div>
              <div className="flex">
                {formData.t2Data.playerS}
                <div className="flex text-red-700 font-bold">
                  {formData.t2Data.chombo[1] > 1 ? (
                    <div>&copy;{formData.t2Data.chombo[1]}</div>
                  ) : formData.t2Data.chombo[1] ? (
                    <div>&copy;</div>
                  ) : (
                    ""
                  )}
                  {formData.t2Data.late[1] > 1 ? (
                    <div>L{formData.t2Data.late[1]}</div>
                  ) : formData.t2Data.late[1] ? (
                    <div>L</div>
                  ) : (
                    ""
                  )}
                </div>
              </div>
              <div>{formData.t2Data.pointsS}</div>
              <div className="col-start-1">West</div>
              <div>{formData.t2Data.teamW}</div>
              <div className="flex">
                {formData.t2Data.playerW}
                <div className="flex text-red-700 font-bold">
                  {formData.t2Data.chombo[2] > 1 ? (
                    <div>&copy;{formData.t2Data.chombo[2]}</div>
                  ) : formData.t2Data.chombo[2] ? (
                    <div>&copy;</div>
                  ) : (
                    ""
                  )}
                  {formData.t2Data.late[2] > 1 ? (
                    <div>L{formData.t2Data.late[2]}</div>
                  ) : formData.t2Data.late[2] ? (
                    <div>L</div>
                  ) : (
                    ""
                  )}
                </div>
              </div>
              <div>{formData.t2Data.pointsW}</div>
              <div className="col-start-1">North</div>
              <div>{formData.t2Data.teamN}</div>
              <div className="flex">
                {formData.t2Data.playerN}{" "}
                <div className="flex text-red-700 font-bold">
                  {formData.t2Data.chombo[3] > 1 ? (
                    <div>&copy;{formData.t2Data.chombo[3]}</div>
                  ) : formData.t2Data.chombo[3] ? (
                    <div>&copy;</div>
                  ) : (
                    ""
                  )}
                  {formData.t2Data.late[3] > 1 ? (
                    <div>L{formData.t2Data.late[3]}</div>
                  ) : formData.t2Data.late[3] ? (
                    <div>L</div>
                  ) : (
                    ""
                  )}
                </div>
              </div>
              <div>{formData.t2Data.pointsN}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
