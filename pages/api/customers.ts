import type { NextApiRequest, NextApiResponse } from "next";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { id } = req.query;

  // GET single customer
  if (req.method === "GET" && id) {
    const customer = await prisma.customer.findUnique({
      where: { id: Number(id) },
    });

    return res.status(200).json(customer);
  }

  // GET all customers
  if (req.method === "GET") {
    const customers = await prisma.customer.findMany({
      orderBy: { id: "asc" },
    });

    return res.status(200).json(customers);
  }

  return res.status(405).json({ message: "Method not allowed" });
}
