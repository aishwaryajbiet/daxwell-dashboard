import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  await prisma.customer.createMany({
    data: [
      { name: "John Carter", status: "active" },
      { name: "Lisa Raymond", status: "inactive" },
      { name: "Stefan Marsh", status: "active" },
      { name: "Amy Johnson", status: "active" },
      { name: "David Stone", status: "inactive" },
    ],
  });
}

main()
  .then(() => prisma.$disconnect())
  .catch((err) => {
    console.error(err);
    prisma.$disconnect();
  });
