import dbHandler from "@/lib/mongoose";
import prisma from "@/lib/prisma";
import Match from "@/models/match";
import Pusher from "pusher";

export async function POST(req: Request) {
  const id = await req.json();
  console.log(id);

  dbHandler();

  const pusher = new Pusher({
    appId: "2004949",
    key: "8b755683fc0adc881f6a",
    secret: "fe34af7e1b2f6c2e1b46",
    cluster: "us2",
    useTLS: true,
  });

  const changes = Match.watch([], { fullDocument: "updateLookup" }).on(
    "change",
    (data) =>
      pusher.trigger("riichiOverlayV2", "matchUpdate", {
        data,
      })
  );

  // const matchData = await prisma.matches.findUnique({
  //   where: { id },
  // });
  // console.log(matchData);

  return new Response(JSON.stringify({ success: true }));
}
