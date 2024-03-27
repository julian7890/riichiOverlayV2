import NewMatchForm from "@/components/match/NewMatchForm";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

const updateData = async () => {
  "use server";
  revalidatePath("/");
};

export default async function newMatch() {
  const teamsData = await prisma.teams.findMany({});
  teamsData.sort((a, b) => a.team.localeCompare(b.team));

  return <NewMatchForm teamsData={teamsData} updateData={updateData} />;
}
