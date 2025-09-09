import { NextResponse } from "next/server";
import prisma from "../../../../../lib/prisma";

export async function GET() {
  try {
    const subCategories = await prisma.subCategory.findMany({
      include: {
        category: true,
        products: true,
      },
    });

    return NextResponse.json(subCategories, { status: 201 });
  } catch (error) {
    console.error({ error: "Internal server error retrieving sub-categories" });
    return NextResponse.json(
      { error: "Internal server error retrieving sub-categories" },
      { status: 500 }
    );
  }
}
