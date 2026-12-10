import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  isGiftOccasion,
  isGiftType,
} from "@/lib/gift-marketplace";


export async function POST(req: Request) {

  try {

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
      images = [],
    } = body;



    // VALIDATION

    if (
      !name ||
      !slug ||
      !categoryId ||
      !price ||
      !description
    ) {

      return NextResponse.json(
        {
          message:"Required fields missing"
        },
        {
          status:400
        }
      );

    }

    if (!isGiftType(giftType)) {
      return NextResponse.json(
        { message: "Select a valid gift type." },
        { status: 400 },
      );
    }

    if (occasion && !isGiftOccasion(occasion)) {
      return NextResponse.json(
        { message: "Select a valid gift occasion." },
        { status: 400 },
      );
    }

    const productGiftWrapPrice = Number(giftWrapPrice ?? 0);
    if (!Number.isFinite(productGiftWrapPrice) || productGiftWrapPrice < 0) {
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

    const productWeight = Number(weight ?? 1);
    if (!Number.isFinite(productWeight) || productWeight <= 0) {
      return NextResponse.json(
        { message: "Product weight must be greater than zero." },
        { status: 400 }
      );
    }



    // CHECK CATEGORY EXISTS

    const category =
      await prisma.category.findUnique({

        where:{
          id:categoryId
        }

      });



    if(!category){

      return NextResponse.json(
        {
          message:"Invalid category selected"
        },
        {
          status:400
        }
      );

    }





    // CHECK PRODUCT SLUG

    const existingProduct =
      await prisma.product.findUnique({

        where:{
          slug
        }

      });



    if(existingProduct){

      return NextResponse.json(
        {
          message:"Product already exists"
        },
        {
          status:400
        }
      );

    }






    const product =
      await prisma.product.create({

        data:{


          name,


          slug,


          categoryId,

          giftType,

          occasion: occasion || null,



          price:Number(price),

          weight:productWeight,

          comparePrice:
            comparePrice
            ? Number(comparePrice)
            : null,



          stock:
            stock
            ? Number(stock)
            : 0,



          sku:
            sku || null,



          shortDescription:
            shortDescription || null,



          description,



          featured:
            featured ?? false,

          giftWrapAvailable: giftWrapAvailable ?? false,

          giftWrapPrice: productGiftWrapPrice,

          giftPackaging: giftPackaging?.trim() || null,

          isTrending: isTrending ?? false,

          isBestSeller: isBestSeller ?? false,


          isActive:
            isActive ?? true,




          images:{

            create:

              images.map((image:string)=>({

                imageUrl:image

              }))

          }



        },


        include:{

          images:true,

          category:true

        }


      });




    return NextResponse.json(
      product,
      {
        status:201
      }
    );



  }


  catch(error){


    console.log(
      "PRODUCT CREATE ERROR:",
      error
    );



    return NextResponse.json(

      {
        message:
        (error instanceof Error ? error.message : null) ||
        "Failed to create product"

      },

      {
        status:500
      }

    );


  }


}