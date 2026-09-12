import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


export async function POST(req: Request) {

  try {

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



          price:Number(price),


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


  catch(error:any){


    console.log(
      "PRODUCT CREATE ERROR:",
      error
    );



    return NextResponse.json(

      {
        message:
        error.message ||
        "Failed to create product"

      },

      {
        status:500
      }

    );


  }


}