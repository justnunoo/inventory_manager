import prisma from "../../../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function DELETE(req, { params }) {
  try {
    const { id } = await params; // no need to await, params is not async

    if (!id) {
      return NextResponse.json(
        { error: "Subcategory ID is required" },
        { status: 400 }
      );
    }

    const subCategoryId = parseInt(id, 10); // convert to integer

    const existingSubCategory = await prisma.subCategory.findUnique({
      where: { id: subCategoryId },
      select: { id: true },
    });

    if (!existingSubCategory) {
      return NextResponse.json(
        { error: "Sub-category with the given ID not found" },
        { status: 404 }
      );
    }

    await prisma.subCategory.delete({
      where: { id: subCategoryId },
    });

    return NextResponse.json(
      { message: "Sub-category deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Internal error occurred while deleting sub-category", error);
    return NextResponse.json(
      { error: "Internal error occurred while deleting sub-category" },
      { status: 500 }
    );
  }
}
