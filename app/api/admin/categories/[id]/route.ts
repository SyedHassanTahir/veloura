import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


// UPDATE CATEGORY

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {

  try {

    const { id } = await params;

    const body = await req.json();

    const {
      name,
      slug,
      description,
      image,
      isActive,
    } = body;


    const category =
      await prisma.category.update({

        where:{
          id,
        },

        data:{
          name,
          slug,
          description,
          image,
          isActive,
        },

      });


    return NextResponse.json(category);


  } catch(error){

    console.log(error);

    return NextResponse.json(
      {
        message:"Failed to update category"
      },
      {
        status:500
      }
    );

  }

}




// DELETE CATEGORY PERMANENTLY

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {

  try {

    const { id } = await params;



    // 1. Remove category from products first
    // because categoryId is optional now

    await prisma.product.updateMany({

      where:{
        categoryId:id,
      },

      data:{
        categoryId:null,
      },

    });



    // 2. Delete product images of products
    // connected with this category

    const products =
      await prisma.product.findMany({

        where:{
          categoryId:id,
        },

        select:{
          id:true,
        },

      });



    const productIds =
      products.map(
        product=>product.id
      );



    if(productIds.length > 0){

      await prisma.productImage.deleteMany({

        where:{
          productId:{
            in:productIds,
          },
        },

      });


    }



    // 3. Delete products

    await prisma.product.deleteMany({

      where:{
        categoryId:id,
      },

    });



    // 4. Delete category permanently

    const category =
      await prisma.category.delete({

        where:{
          id,
        },

      });



    return NextResponse.json({

      message:"Category deleted permanently",

      category,

    });



  } catch(error){

    console.log(error);


    return NextResponse.json(

      {
        message:"Failed to delete category permanently"
      },

      {
        status:500
      }

    );

  }

}