import prisma from "../../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const products = await prisma.product.findMany({
      include: {
        category: true,
        subCategory: true,
      },
    });

    return NextResponse.json(products || [], { status: 201 });
  } catch (error) {
    console.error("Internal error occured while retrieving products");
    return NextResponse.json(
      { error: "Internal error occured while retrieving products" },
      { status: 500 }
    );
  }
}
