import prisma from "../../../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function PUT(req, { params }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const { name } = body;

    if (!name)
      return NextResponse.json(
        { error: "New Category name is required" },
        { status: 400 }
      );

    const category = await prisma.category.update({
      where: {
        id: parseInt(id),
      },
      data: {
        name,
      },
      include: {
        subCategories: true, // Include subcategories in the response
        products: true, // Include products in the response
      },
    });

    return NextResponse.json(category, { status: 200 });
  } catch (error) {
    console.error("Internal error updating category");
    return NextResponse.json(
      { error: "Internal error updating category" },
      { status: 500 }
    );
  }
}
