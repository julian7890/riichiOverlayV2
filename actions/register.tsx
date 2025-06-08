"use server";

import prisma from "@/lib/prisma";

export async function register(req: any) {
  const res = prisma.players.create({
    data: {
      name: req,
    },
  });
  return res;
}
