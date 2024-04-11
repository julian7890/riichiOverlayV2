import prisma from "@/lib/prisma";
import Overlay from "@/components/overlay/Overlay";

type params = {
  params: {
    id: string;
  };
};

export default async function OverlayPage({ params }: params) {
  const matchData = await prisma.matches.findUnique({
    where: { id: params.id },
  });

  return <Overlay matchData={matchData} />;
}
