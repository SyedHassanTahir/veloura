import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";


// GET USER ADDRESSES

export async function GET() {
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


    const addresses = await prisma.address.findMany({

      where: {
        userId: session.user.id,
      },

      orderBy: {
        isDefault: "desc",
      },

    });


    return NextResponse.json(addresses);


  } catch (error) {

    console.error(error);


    return NextResponse.json(
      {
        message: "Failed to fetch addresses",
      },
      {
        status:500,
      }
    );

  }
}





// CREATE ADDRESS

export async function POST(request: Request) {

  try {


    const session = await auth();


    if (!session?.user?.id) {

      return NextResponse.json(
        {
          message:"Unauthorized",
        },
        {
          status:401,
        }
      );

    }



    const body = await request.json();



    const {
      fullName,
      phone,
      address,
      city,
      province,
      postalCode,
      type,
      isDefault,
    } = body;



    const userId = session.user.id;



    // Remove previous default address

    if(isDefault){

      await prisma.address.updateMany({

        where:{
          userId,
        },

        data:{
          isDefault:false,
        },

      });

    }




    const newAddress = await prisma.address.create({

      data:{

        userId,

        fullName,
        phone,
        address,
        city,
        province,
        postalCode,

        type,

        isDefault: isDefault ?? false,

      },

    });



    return NextResponse.json(newAddress);



  } catch(error){


    console.error(error);


    return NextResponse.json(
      {
        message:"Failed to create address",
      },
      {
        status:500,
      }
    );


  }

}