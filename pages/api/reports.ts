import { PrismaClient } from "@prisma/client";
import type { NextApiRequest, NextApiResponse } from "next";

const prisma = new PrismaClient();

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const total = await prisma.customer.count();
  const active = await prisma.customer.count({ where: { status: "active" } });
  const inactive = await prisma.customer.count({ where: { status: "inactive" } });

  const recent = await prisma.customer.findMany({
    orderBy: { id: "desc" },   // Show last 5 new ones
    take: 5,
  });

  res.status(200).json({
    total,
    active,
    inactive,
    recent,
  });
}
