import prisma from "../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      include: {
        category: true,
        subCategory: true,
      },
    });

    const sales = await prisma.sale.findMany({
      include: {
        items: {
          include: {
            product: {
              select: { id: true, name: true, sku: true, price: true },
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    const categories = await prisma.category.findMany({
      include: {
        subCategories: true,
        products: true,
      },
    });

    const subCategories = await prisma.subCategory.findMany({
      include: {
        category: true,
        products: true,
      },
    });

    const payload = { sales, products, categories, subCategories };

    console.log(Object.keys(payload));

    return NextResponse.json(payload, { status: 201 });
  } catch (error) {
    console.error("Internal server error.");
    return NextResponse.json(
      { error: "Internal server error ocured while retrieving sales" },
      { status: 500 }
    );
  }
}
