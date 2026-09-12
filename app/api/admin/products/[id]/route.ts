import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  req: Request,
  context: {
    params: Promise<{
      id: string;
    }>;
  }
) {
  try {
    const { id } = await context.params;

    const body = await req.json();

    const {
      name,
      slug,
      categoryId,
      price,
      comparePrice,
      stock,
      sku,
      shortDescription,
      description,
      featured,
      isActive,
      images,
    } = body;

    const product = await prisma.product.update({
      where: {
        id,
      },

      data: {
        name,
        slug,
        categoryId,
        price,
        comparePrice,
        stock,
        sku,
        shortDescription,
        description,
        featured,
        isActive,

        images: {
          deleteMany: {},

          create: images.map((image: string) => ({
            imageUrl: image,
          })),
        },
      },

      include: {
        images: true,
      },
    });

    return NextResponse.json(product);
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        message: "Failed to update product",
      },
      {
        status: 500,
      }
    );
  }
}
export async function DELETE(
  req: Request,
  context: {
    params: Promise<{
      id: string;
    }>;
  }
) {
  try {
    const { id } = await context.params;


    // delete product images first
    await prisma.productImage.deleteMany({
      where: {
        productId: id,
      },
    });


    // delete product
    const product = await prisma.product.delete({
      where: {
        id,
      },
    });


    return NextResponse.json(product);


  } catch (error) {

    console.log(error);


    return NextResponse.json(
      {
        message: "Failed to delete product",
      },
      {
        status: 500,
      }
    );

  }
}