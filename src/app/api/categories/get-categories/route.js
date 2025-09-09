import prisma from "../../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const categories = await prisma.category.findMany({
      include: {
        subCategories: true,
        products: true,
      },
    });

    return NextResponse.json(categories || [], { status: 201 });
  } catch (error) {
    console.error("Internal server error");
    return NextResponse.json({
      error: "Internal server error retrieving categories",
    });
  }
}
