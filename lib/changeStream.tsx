"use server";
import Match from "@/models/match";

const changeStream = async () => {
  const changeStream = Match.watch(
    [
      {
        $project: {
          fullDocument_id: "$fullDocument._id",
        },
      },
    ],
    { fullDocument: "updateLookup" }
  );
  changeStream.on("change", (data) => {
    return "test";
  });
};

export default changeStream;
