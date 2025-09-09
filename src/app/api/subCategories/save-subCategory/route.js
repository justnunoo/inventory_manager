import prisma from "../../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, categoryId } = body;

    if (!name || !categoryId) {
      return NextResponse.json(
        { error: "Both name and categoryId are required." },
        { status: 400 }
      );
    }

    // Ensure category exists
    const category = await prisma.category.findUnique({
      where: { id: categoryId },
    });
    if (!category) {
      return NextResponse.json(
        { error: "Category not found" },
        { status: 404 }
      );
    }

    const subCategory = await prisma.subCategory.create({
      data: { name, categoryId },
      include: { category: true }, // return parent too
    });

    return NextResponse.json(subCategory, { status: 201 });
  } catch (error) {
    console.error("Internal server error saving sub-category:", error);
    return NextResponse.json(
      { error: "Internal server error saving sub-category" },
      { status: 500 }
    );
  }
}
