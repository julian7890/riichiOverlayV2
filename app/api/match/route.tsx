import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

export async function GET(request: any) {
  const result = await prisma.matches.findMany({});
  return NextResponse.json(result);
}

export async function POST(request: any) {
  const res = await request.json();
  if (!res.id) {
    const result = await prisma.matches.create({ data: res });
    return NextResponse.json(result);
  } else {
    try {
      res.updateData.version = { increment: 1 };
      const currentVersion = await prisma.matches.findUnique({
        where: { id: res.id },
      });
      const updatedMatch = await prisma.matches.update({
        where: { id: res.id, version: currentVersion?.version },
        data: res.updateData,
      });

      return NextResponse.json(updatedMatch);
    } catch (error) {
      res.updateData.version = { increment: 1 };
      const currentVersion = await prisma.matches.findUnique({
        where: { id: res.id },
      });
      const updatedMatch = await prisma.matches.update({
        where: { id: res.id, version: currentVersion?.version },
        data: res.updateData,
      });

      return NextResponse.json(updatedMatch);
    }
  }
}
