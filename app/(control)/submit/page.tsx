import TableSubmitForm from "@/components/match/TableSubmitForm";
import prisma from "@/lib/prisma";

export default async function submitPage() {
  const teamsData = await prisma.teams.findMany({});
  teamsData.sort((a, b) => a.team.localeCompare(b.team));
  return (
    <div>
      <TableSubmitForm teamsData={teamsData} />
    </div>
  );
}
