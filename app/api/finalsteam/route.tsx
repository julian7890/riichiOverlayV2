import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(request: any) {
  const result = await prisma.finals.findMany({});
  return NextResponse.json(result);
}

export async function POST(request: any) {
  const res = await request.json();
  const updatedTeam = await prisma.finals.update({
    where: { id: res.id },
    data: { ...res, id: undefined },
  });
  return NextResponse.json(updatedTeam);
}
