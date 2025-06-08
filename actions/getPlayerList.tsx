"use server";

import prisma from "@/lib/prisma";

export async function getPlayerList() {
  const res = await prisma.players.findMany();
  res.sort((a, b) => a.name.localeCompare(b.name));
  return res;
}
