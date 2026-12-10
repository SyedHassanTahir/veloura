import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  isGiftOccasion,
  isGiftType,
} from "@/lib/gift-marketplace";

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
      giftType,
      occasion,
      price,
      weight,
      comparePrice,
      stock,
      sku,
      shortDescription,
      description,
      featured,
      giftWrapAvailable,
      giftWrapPrice,
      giftPackaging,
      isTrending,
      isBestSeller,
      isActive,
      images,
    } = body;

    const productGiftWrapPrice =
      giftWrapPrice === undefined ? undefined : Number(giftWrapPrice);
    if (
      productGiftWrapPrice !== undefined &&
      (!Number.isFinite(productGiftWrapPrice) || productGiftWrapPrice < 0)
    ) {
      return NextResponse.json(
        { message: "Gift wrapping fee must be zero or greater." },
        { status: 400 }
      );
    }

    if (
      [giftWrapAvailable, isTrending, isBestSeller].some(
        (value) => value !== undefined && typeof value !== "boolean"
      )
    ) {
      return NextResponse.json(
        { message: "Gift product flags must be boolean values." },
        { status: 400 }
      );
    }

    if (
      giftPackaging !== undefined &&
      giftPackaging !== null &&
      (typeof giftPackaging !== "string" || giftPackaging.length > 150)
    ) {
      return NextResponse.json(
        { message: "Gift packaging details must be 150 characters or fewer." },
        { status: 400 }
      );
    }

    const productWeight =
      weight === undefined ? undefined : Number(weight);
    if (
      productWeight !== undefined &&
      (!Number.isFinite(productWeight) || productWeight <= 0)
    ) {
      return NextResponse.json(
        { message: "Product weight must be greater than zero." },
        { status: 400 }
      );
    }

    if (giftType !== undefined && !isGiftType(giftType)) {
      return NextResponse.json(
        { message: "Select a valid gift type." },
        { status: 400 },
      );
    }

    if (
      occasion !== undefined &&
      occasion !== null &&
      occasion !== "" &&
      !isGiftOccasion(occasion)
    ) {
      return NextResponse.json(
        { message: "Select a valid gift occasion." },
        { status: 400 },
      );
    }

    const product = await prisma.product.update({
      where: {
        id,
      },

      data: {
        name,
        slug,
        categoryId,
        ...(giftType !== undefined ? { giftType } : {}),
        ...(occasion !== undefined ? { occasion: occasion || null } : {}),
        price,
        ...(productWeight !== undefined
          ? { weight: productWeight }
          : {}),
        comparePrice,
        stock,
        sku,
        shortDescription,
        description,
        featured,
        ...(giftWrapAvailable !== undefined
          ? { giftWrapAvailable }
          : {}),
        ...(productGiftWrapPrice !== undefined
          ? { giftWrapPrice: productGiftWrapPrice }
          : {}),
        ...(giftPackaging !== undefined
          ? { giftPackaging: giftPackaging?.trim() || null }
          : {}),
        ...(isTrending !== undefined
          ? { isTrending }
          : {}),
        ...(isBestSeller !== undefined
          ? { isBestSeller }
          : {}),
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