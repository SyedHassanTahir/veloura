import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";


// UPDATE ADDRESS

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {

    const session = await auth();


    if (!session?.user?.id) {
      return NextResponse.json(
        {
          message: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }


    const { id } = await params;


    const body = await request.json();


    // Check address belongs to user

    const existingAddress = await prisma.address.findFirst({

      where: {
        id,
        userId: session.user.id,
      },

    });


    if (!existingAddress) {

      return NextResponse.json(
        {
          message: "Address not found",
        },
        {
          status: 404,
        }
      );

    }



    const updatedAddress = await prisma.address.update({

      where: {
        id,
      },


      data: {

        fullName: body.fullName,
        phone: body.phone,
        address: body.address,
        city: body.city,
        province: body.province,
        postalCode: body.postalCode,

        type: body.type,

        isDefault: body.isDefault ?? false,

      },

    });



    return NextResponse.json(updatedAddress);



  } catch (error) {

    console.error(error);


    return NextResponse.json(
      {
        message: "Failed to update address",
      },
      {
        status: 500,
      }
    );

  }
}







// DELETE ADDRESS

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {

  try {


    const session = await auth();



    if (!session?.user?.id) {

      return NextResponse.json(
        {
          message: "Unauthorized",
        },
        {
          status: 401,
        }
      );

    }



    const { id } = await params;



    // Check ownership

    const address = await prisma.address.findFirst({

      where: {

        id,

        userId: session.user.id,

      },

    });



    if (!address) {

      return NextResponse.json(
        {
          message: "Address not found",
        },
        {
          status: 404,
        }
      );

    }




    await prisma.address.delete({

      where: {

        id,

      },

    });



    return NextResponse.json(
      {
        message: "Address deleted successfully",
      }
    );




  } catch(error) {


    console.error(error);



    return NextResponse.json(

      {
        message: "Failed to delete address",
      },

      {
        status:500,
      }

    );


  }

}