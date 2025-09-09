import prisma from "../../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    const { name } = body;

    if (!name)
      return NextResponse.json(
        { error: "Category name is required" },
        { status: 400 }
      );

    const existingCategory = await prisma.category.findUnique({
      where: {
        name,
      },
    });

    if (existingCategory) {
      return NextResponse.json(
        {
          error: `Category with name ${name} already exists. Please change name`,
        },
        { status: 401 }
      );
    }

    const category = await prisma.category.create({
      data: {
        name,
      },
    });

    return NextResponse.json(category, { status: 201 });
  } catch (error) {
    console.error("Internal Error saving category.");
    return NextResponse.json(
      { error: "Internal Server Error Occured" },
      { status: 500 }
    );
  }
}
