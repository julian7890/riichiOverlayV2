import prisma from "@/lib/prisma";
import { pusherServer } from "@/lib/pusher";

export async function POST(req: Request) {
  const id = await req.json();
  console.log(id);
  const matchData = await prisma.matches.findUnique({
    where: { id },
  });
  pusherServer.trigger("nLeague", "matchUpdate", {
    matchData,
  });
  return new Response(JSON.stringify({ success: true }));
}
