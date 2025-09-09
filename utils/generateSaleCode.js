import prisma from "../lib/prisma";

export async function generateSaleCode() {
  const year = new Date().getFullYear();

  const lastSale = await prisma.sale.findFirst({
    where: {
      code: { startsWith: `SALE-${year}-` },
    },
    orderBy: { createdAt: "desc" },
    select: { code: true },
  });

  let nextNumber = 1;
  if (lastSale?.code) {
    const lastNumber = parseInt(lastSale.code.split("-").pop(), 10);
    nextNumber = lastNumber + 1;
  }

  return `SALE-${year}-${String(nextNumber).padStart(4, "0")}`;
}
