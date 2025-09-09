import prisma from "../../../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function PATCH(req, { params }) {
  try {
    const {
      name,
      sku,
      categoryId,
      subCategoryId,
      description,
      stock,
      price,
      unit,
      active,
    } = await req.json();

    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        { error: "Product ID is required." },
        { status: 400 }
      );
    }

    const existingProduct = await prisma.product.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!existingProduct) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const updatedProduct = await prisma.product.update({
      where: { id },
      data: {
        ...(name && { name: name.trim() }),
        ...(sku && { sku: sku.trim() }),
        ...(categoryId !== undefined && { categoryId: parseInt(categoryId) }),
        ...(subCategoryId !== undefined && {
          subCategoryId: parseInt(subCategoryId),
        }),
        ...(description !== undefined && { description: description.trim() }),
        ...(stock !== undefined && { stock: parseInt(stock) }),
        ...(price !== undefined && { price: parseFloat(price) }),
        ...(unit && { unit }),
        ...(active !== undefined && { active }),
      },
      include: {
        category: true,
        subCategory: true,
      },
    });

    return NextResponse.json(updatedProduct, { status: 200 });
  } catch (error) {
    console.error(
      "Internal server error occurred while updating product",
      error
    );
    return NextResponse.json(
      { error: "Internal server error occurred while updating product" },
      { status: 500 }
    );
  }
}
