import prisma from "../../../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function PATCH(req, { params }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const { name, categoryId } = body;

    if (!id || !name || !categoryId) {
      return NextResponse.json(
        {
          error:
            "Sub-category ID, new name, and associated category are required",
        },
        { status: 400 }
      );
    }

    const subCategory = await prisma.subCategory.update({
      where: {
        id: parseInt(id),
      },
      data: {
        name,
        categoryId,
      },
      include: { category: true },
    });

    return NextResponse.json(subCategory, { status: 200 });
  } catch (error) {
    console.error(
      "Internal server error occurred when updating sub-category:",
      error
    );
    return NextResponse.json(
      { error: "Internal server error occurred when updating sub-category" },
      { status: 500 }
    );
  }
}
