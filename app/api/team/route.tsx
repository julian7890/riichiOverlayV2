import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

export async function GET(request: any) {
  const result = await prisma.teams.findMany({});
  return NextResponse.json(result);
}

export async function POST(request: any) {
  const res = await request.json();
  //   const result = await prisma.teams.create({
  //     data: { ...res, id: undefined },
  //   });
  //   return NextResponse.json(result);
  const updatedTeam = await prisma.teams.update({
    where: { id: res.id },
    data: { ...res, id: undefined },
  });
  revalidatePath("/overlay/[id]", "page");
  return NextResponse.json(updatedTeam);
}
