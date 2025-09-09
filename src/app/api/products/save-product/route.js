// import prisma from "../../../../../lib/prisma";
// import { NextResponse } from "next/server";

// function getStockStatus(stock) {
//   if (stock <= 0) return "OUT_OF_STOCK";
//   if (stock <= 5) return "LOW_STOCK";
//   return "IN_STOCK";
// }

// // ✅ Use POST for creating a product
// export async function POST(req) {
//   try {
//     const {
//       name,
//       sku,
//       categoryId,
//       subCategoryId,
//       description,
//       stock,
//       price,
//       unit,
//       active,
//     } = await req.json();

//     if (!name || !sku || !price) {
//       return NextResponse.json(
//         { error: "Name, SKU, and price are required to create a product." },
//         { status: 400 }
//       );
//     }

//     // ✅ Check uniqueness based on SKU (you should enforce @unique on sku in schema)
//     const existingProduct = await prisma.product.findFirst({
//       where: { sku },
//       select: { id: true },
//     });

//     if (existingProduct) {
//       return NextResponse.json(
//         { error: "Product with this SKU already exists." },
//         { status: 409 }
//       );
//     }

//     const product = await prisma.product.create({
//       data: {
//         ...(name && { name: name.trim() }),
//         ...(sku && { sku: sku.trim() }),
//         ...(categoryId !== undefined && { categoryId: parseInt(categoryId) }),
//         ...(subCategoryId !== undefined && {
//           subCategoryId: parseInt(subCategoryId),
//         }),
//         ...(description !== undefined && { description: description.trim() }),
//         ...(stock !== undefined && { stock: parseInt(stock) }),
//         ...(price !== undefined && { price: parseFloat(price) }),
//         ...(unit && { unit }),
//         ...(active !== undefined && { active }),
//         stockStatus: getStockStatus(stock !== undefined ? parseInt(stock) : 0),
//       },
//       include: {
//         category: true,
//         subCategory: true,
//       },
//     });

//     return NextResponse.json(product, { status: 201 });
//   } catch (error) {
//     console.error(
//       "Internal server error occurred while creating product",
//       error
//     );
//     return NextResponse.json(
//       { error: "Internal server error occurred while creating product" },
//       { status: 500 }
//     );
//   }
// }

import prisma from "../../../../../lib/prisma";
import { NextResponse } from "next/server";

// ✅ Helper to determine stock status
function getStockStatus(stock) {
  if (stock <= 0) return "OUT_OF_STOCK";
  if (stock <= 5) return "LOW_STOCK";
  return "IN_STOCK";
}

export async function POST(req) {
  try {
    const {
      name,
      sku,
      categoryId,
      subCategoryId,
      description,
      stock,
      price,
      unit,
      active,
    } = await req.json();

    if (!name || !sku || !price) {
      return NextResponse.json(
        { error: "Name, SKU, and price are required to create a product." },
        { status: 400 }
      );
    }

    // ✅ Check uniqueness based on SKU
    const existingProduct = await prisma.product.findUnique({
      where: { sku }, // (ensure sku is @unique in schema)
      select: { id: true },
    });

    if (existingProduct) {
      return NextResponse.json(
        { error: "Product with this SKU already exists." },
        { status: 409 }
      );
    }

    const parsedStock = stock !== undefined ? parseInt(stock) : 0;
    const parsedPrice = price !== undefined ? parseFloat(price) : 0;

    const product = await prisma.product.create({
      data: {
        name: name.trim(),
        sku: sku.trim(),
        ...(categoryId !== undefined && { categoryId: parseInt(categoryId) }),
        ...(subCategoryId !== undefined && {
          subCategoryId: parseInt(subCategoryId),
        }),
        ...(description && { description: description.trim() }),
        stock: parsedStock,
        price: parsedPrice,
        ...(unit && { unit }),
        ...(active !== undefined && { active }),
        stockStatus: getStockStatus(parsedStock),
      },
      include: {
        category: true,
        subCategory: true,
      },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json(
      { error: "Internal server error occurred while creating product" },
      { status: 500 }
    );
  }
}
