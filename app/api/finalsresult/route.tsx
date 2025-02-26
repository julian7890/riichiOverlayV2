import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

export async function GET(request: any) {
  const result = await prisma.finalsResults.findMany({});
  return NextResponse.json(result);
}

export async function POST(request: any) {
  const res = await request.json();
  if (!res.id) {
    const result = await prisma.finalsResults.create({ data: res });
    return NextResponse.json(result);
  } else {
    const updatedMatch = await prisma.finalsResults.update({
      where: { id: res.id },
      data: res.updateData,
    });
    revalidatePath("/edit/[id]", "page");
    return NextResponse.json(updatedMatch);
  }
}
