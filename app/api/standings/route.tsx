import { NextResponse } from "next/server";

export async function POST() {
  const doraNekoId = "168fa46c-2b9b-4d25-b9f9-8f4d53a38893";
  const brooklynSoursId = "f0e31880-f639-44fa-8935-64145ebf7f1b";
  const opieDopesId = "edfaab63-a333-4ea4-b19e-ee314cd759eb";
  const teamYakumenId = "47c514be-efc3-4271-b3c5-44c739621fd3";
  const emperorPenguinsId = "29fba479-fca3-4575-ad88-fd520fe68892";
  const peregrineFalkansId = "021f2aff-acf7-43bb-aead-041f4cba8564";
  const queensMahjongTriadId = "f2c2dbc3-e71e-46e3-8f60-d8b0f00affbf";
  const destroyersId = "107b0e25-0659-4a79-a81c-fe73f35d7126";

  const API_KEY = process.env.NEXT_PUBLIC_WIXKEY;

  const getCurrentData = async () => {
    try {
      const res = await fetch(
        "https://www.wixapis.com/wix-data/v2/items/query",
        {
          cache: "no-store",
          method: "POST",
          headers: {
            "wix-site-id": "57aca414-7189-4ac1-a4fd-54d43c0a743a",
            Authorization: `${API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            dataCollectionId: "NomiLeagueScores",
            query: {
              filter: { season: "S2" },
              fields: ["team", "score"],
              paging: { limit: 1000 },
            },
          }),
        }
      );
      const obj = await res.json();
      const output = obj.dataItems;
      return output;
    } catch (err) {
      console.log(err);
    }
  };

  const data = await getCurrentData();

  //   const aggregateScore = async (teamId:string) => {
  //     try {
  //       const output = await getCurrentData();
  //       const teamData = output.filter((entry) => {
  //         return entry.data.team == teamId;
  //       });
  //       const score = teamData.reduce((total, match) => {
  //         return ((total * 1000 + match.data.score * 1000) / 1000).toFixed(1);
  //       }, 0);

  //       switch (teamId) {
  //         case doraNekoId:
  //           return {
  //             team: "Team Dora Neko",
  //             points: score,
  //           };
  //         case emperorPenguinsId:
  //           return {
  //             team: "The Emperor Penguins",
  //             points: score,
  //           };
  //         case destroyersId:
  //           return {
  //             team: "Destroyers",
  //             points: score,
  //           };
  //         case peregrineFalkansId:
  //           return {
  //             team: "The Peregrine FalKANs",
  //             points: score,
  //           };
  //         case brooklynSoursId:
  //           return {
  //             team: "Brooklyn Sours",
  //             points: score,
  //           };
  //         case teamYakumenId:
  //           return {
  //             team: "Team Yakumen",
  //             points: score,
  //           };
  //         case opieDopesId:
  //           return {
  //             team: "Opie Dopes",
  //             points: score,
  //           };
  //         case queensMahjongTriadId:
  //           return {
  //             team: "Queens Mahjong Triad",
  //             points: score,
  //           };
  //         default:
  //           break;
  //       }
  //     } catch (err) {
  //       console.log(err);
  //     }
  //   };

  //   const getScore = async () => {
  //     try {
  //       const result = [];

  //       result.push(await aggregateScore(doraNekoId));
  //       result.push(await aggregateScore(emperorPenguinsId));
  //       result.push(await aggregateScore(brooklynSoursId));
  //       result.push(await aggregateScore(teamYakumenId));
  //       result.push(await aggregateScore(queensMahjongTriadId));
  //       result.push(await aggregateScore(peregrineFalkansId));
  //       result.push(await aggregateScore(opieDopesId));
  //       result.push(await aggregateScore(destroyersId));

  //       return result;
  //     } catch (err) {
  //       console.log(err);
  //     }
  //   };

  //   const getRankData = async () => {
  //     try {
  //       const result = await getScore();
  //       const ranks = result.sort((a, b) => {
  //         return b.points - a.points;
  //       });
  //       ranks[0].rank = "1st";
  //       ranks[1].rank = "2nd";
  //       ranks[2].rank = "3rd";
  //       ranks[3].rank = "4th";
  //       ranks[4].rank = "5th";
  //       ranks[5].rank = "6th";
  //       ranks[6].rank = "7th";
  //       ranks[7].rank = "8th";
  //       return ranks;
  //     } catch (err) {
  //       console.log(err);
  //     }
  //   };

  //   const getFinalsData = async () =>{
  //     try{
  //       const result = await Team.find({}).lean();
  //       const ranks = result.sort((a, b) => {
  //         return b.score - a.score;
  //       });
  //       ranks[0].rank = "1st";
  //       ranks[1].rank = "2nd";
  //       ranks[2].rank = "3rd";
  //       ranks[3].rank = "4th";
  //       ranks[4].rank = "5th";
  //       ranks[5].rank = "6th";
  //       ranks[6].rank = "7th";
  //       ranks[7].rank = "8th";
  //       return ranks;
  //     } catch (err) {
  //       console.log(err);
  //     }
  //   }

  return NextResponse.json({ data });
}
