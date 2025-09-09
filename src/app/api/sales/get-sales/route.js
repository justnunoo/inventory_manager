import prisma from "../../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // const sales = await prisma.sale.findMany({
    //   include: {
    //     items: {
    //       include: {
    //         product: true,
    //       },
    //     },
    //   },
    //   orderBy: { createdAt: "desc" },
    // });

    const sales = await prisma.sale.findMany({
      include: {
        items: {
          include: {
            product: {
              select: { id: true, name: true, sku: true, price: true },
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(sales, { status: 201 });
  } catch (error) {
    console.error("Internal server error.");
    return NextResponse.json(
      { error: "Internal server error ocured while retrieving sales" },
      { status: 500 }
    );
  }
}
