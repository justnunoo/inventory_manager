import prisma from "../../../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function DELETE(req, { params }) {
  try {
    const { id } = await params;

    const productId = parseInt(id);

    if (!id) {
      return NextResponse.json(
        { error: "Product ID is required to delete a product." },
        { status: 400 }
      );
    }

    const existingProduct = await prisma.product.findUnique({
      where: {
        id,
      },
    });

    if (!existingProduct) {
      return NextResponse.json(
        { error: "Product not found." },
        { status: 404 }
      );
    }

    await prisma.product.delete({
      where: {
        id,
      },
    });

    return NextResponse.json(
      { message: "Product deleted successfully." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Internal server error deleting product:", error);
    return NextResponse.json(
      { error: "Internal server error occurred while deleting product." },
      { status: 500 }
    );
  }
}
