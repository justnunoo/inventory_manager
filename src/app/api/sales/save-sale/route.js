// import { NextResponse } from "next/server";
// import prisma from "../../../../../lib/prisma";
// import { generateSaleCode } from "../../../../../utils/generateSaleCode";

// export async function POST(req) {
//   try {
//     const body = await req.json();
//     const { items } = body;

//     if (!items || !Array.isArray(items) || items.length === 0) {
//       return NextResponse.json(
//         { error: "At least one sale item is required" },
//         { status: 400 }
//       );
//     }

//     // Validate items
//     for (const item of items) {
//       if (!item.productId || !item.sku || !item.quantity || !item.unit) {
//         return NextResponse.json(
//           { error: "Each item must have productId, sku, quantity, and unit" },
//           { status: 400 }
//         );
//       }
//     }

//     const result = await prisma.$transaction(async (tx) => {
//       // Generate unique code inside transaction
//       const code = await generateSaleCode(tx);

//       // Fetch product prices
//       const productIds = items.map((i) => i.productId);
//       const products = await tx.product.findMany({
//         where: { id: { in: productIds } },
//         select: { id: true, price: true },
//       });

//       // Map for quick lookup
//       const priceMap = {};
//       products.forEach((p) => {
//         priceMap[p.id] = p.price;
//       });

//       // Compute total
//       let total = 0;
//       const saleItemsData = items.map((item) => {
//         const unitPrice = priceMap[item.productId] || 0;
//         const lineTotal = unitPrice * item.quantity;
//         total += lineTotal;

//         return {
//           productId: item.productId,
//           qty: item.quantity,
//           unit: item.unit,
//         };
//       });

//       // Create Sale
//       const sale = await tx.sale.create({
//         data: {
//           code,
//           total,
//           items: {
//             create: saleItemsData,
//           },
//         },
//         include: {
//           items: true,
//         },
//       });

//       return sale;
//     });

//     return NextResponse.json(result, { status: 201 });
//   } catch (error) {
//     console.error("Error creating sale:", error);
//     return NextResponse.json(
//       { error: "Failed to create sale" },
//       { status: 500 }
//     );
//   }
// }
import { NextResponse } from "next/server";
import prisma from "../../../../../lib/prisma";
import { generateSaleCode } from "../../../../../utils/generateSaleCode";

export async function POST(req) {
  try {
    const body = await req.json();
    const { items } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: "At least one sale item is required" },
        { status: 400 }
      );
    }

    // Validate items
    for (const item of items) {
      if (!item.productId || !item.sku || !item.quantity || !item.unit) {
        return NextResponse.json(
          { error: "Each item must have productId, sku, quantity, and unit" },
          { status: 400 }
        );
      }
    }

    function getStockStatus(stock) {
      if (stock <= 0) return "OUT_OF_STOCK";
      if (stock <= 5) return "LOW_STOCK";
      return "IN_STOCK";
    }

    const result = await prisma.$transaction(async (tx) => {
      // Generate unique code inside transaction
      const code = await generateSaleCode(tx);

      // Fetch product prices + stock
      const productIds = items.map((i) => i.productId);
      const products = await tx.product.findMany({
        where: { id: { in: productIds } },
        select: { id: true, price: true, stock: true },
      });

      // Map for quick lookup
      const productMap = {};
      products.forEach((p) => {
        productMap[p.id] = { price: p.price, stock: p.stock };
      });

      // Compute total and build items
      let total = 0;
      const saleItemsData = [];

      for (const item of items) {
        const product = productMap[item.productId];
        if (!product) {
          throw new Error(`Product ${item.productId} not found`);
        }

        // Check stock availability
        if (product.stock < item.quantity) {
          throw new Error(
            `Insufficient stock for product ${item.productId}. Available: ${product.stock}, Requested: ${item.quantity}`
          );
        }

        const unitPrice = Number(product.price) || 0;
        const lineTotal = unitPrice * Number(item.quantity);
        total += lineTotal;

        // Deduct stock
        await tx.product.update({
          where: { id: item.productId },
          data: {
            stock: { decrement: item.quantity },
            stockStatus: getStockStatus(product.stock - item.quantity),
          },
        });

        saleItemsData.push({
          productId: item.productId,
          qty: item.quantity,
          unit: item.unit,
        });
      }

      // Create Sale
      const sale = await tx.sale.create({
        data: {
          code,
          total,
          items: {
            create: saleItemsData,
          },
        },
        include: {
          items: true,
        },
      });

      return sale;
    });

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error("Error creating sale:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create sale" },
      { status: 500 }
    );
  }
}
