// prisma/seed.js

import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Categories
  const electronics = await prisma.category.create({
    data: { name: "Electronics" },
  });
  const groceries = await prisma.category.create({
    data: { name: "Groceries" },
  });

  // Suppliers
  const supplier1 = await prisma.supplier.create({
    data: {
      name: "TechWorld Ltd.",
      email: "sales@techworld.com",
      phone: "050-123-4567",
      address: "Accra, Ghana",
    },
  });

  const supplier2 = await prisma.supplier.create({
    data: {
      name: "Fresh Foods Ltd.",
      email: "orders@freshfoods.com",
      phone: "050-987-6543",
      address: "Kumasi, Ghana",
    },
  });

  // Products
  const laptop = await prisma.product.create({
    data: {
      name: "HP Laptop",
      sku: "HP-001",
      description: "15-inch laptop with 8GB RAM",
      categoryId: electronics.id,
      stockLevels: {
        create: { quantity: 10, reorderPoint: 2, reorderQty: 5 },
      },
      suppliers: {
        create: { supplierId: supplier1.id },
      },
      prices: {
        create: { amount: 4500.0 },
      },
    },
  });

  const rice = await prisma.product.create({
    data: {
      name: "Bag of Rice 25kg",
      sku: "RICE-25KG",
      description: "Premium Jasmine Rice",
      categoryId: groceries.id,
      stockLevels: {
        create: { quantity: 50, reorderPoint: 10, reorderQty: 20 },
      },
      suppliers: {
        create: { supplierId: supplier2.id },
      },
      prices: {
        create: { amount: 300.0 },
      },
    },
  });

  // Purchase (restocking rice)
  const purchase = await prisma.purchase.create({
    data: {
      supplierId: supplier2.id,
      code: "PO-001",
      total: 6000,
      items: {
        create: [
          {
            productId: rice.id,
            qty: 20,
            unitPrice: 300,
          },
        ],
      },
    },
  });

  // Sale (selling a laptop)
  const sale = await prisma.sale.create({
    data: {
      code: "SO-001",
      total: 4500,
      items: {
        create: [
          {
            productId: laptop.id,
            qty: 1,
            unitPrice: 4500,
          },
        ],
      },
    },
  });

  console.log("✅ Seeding completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
