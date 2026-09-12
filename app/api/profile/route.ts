import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";


export async function GET() {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }


    const user = await prisma.user.findUnique({
      where: {
        id: session.user.id,
      },
      select: {
        id: true,
        fullName: true,
        email: true,
        phone: true,
        image: true,
      },
    });


    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }


    return NextResponse.json(user);

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}



export async function PATCH(
  request: Request
) {

  try {

    const session = await auth();


    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }


    const body = await request.json();

    const {
      fullName,
      email,
      phone,
    } = body;



    if (!fullName || !email) {
      return NextResponse.json(
        { error: "Name and email are required" },
        { status: 400 }
      );
    }



    const existingUser =
      await prisma.user.findUnique({
        where: {
          email,
        },
      });



    if (
      existingUser &&
      existingUser.id !== session.user.id
    ) {
      return NextResponse.json(
        {
          error:
            "Email already exists",
        },
        {
          status: 400,
        }
      );
    }



    const updatedUser =
      await prisma.user.update({

        where: {
          id: session.user.id,
        },

        data: {
          fullName,
          email,
          phone,
        },

        select: {
          id: true,
          fullName: true,
          email: true,
          phone: true,
        },

      });



    return NextResponse.json(
      updatedUser
    );


  } catch(error){

    console.log(error);

    return NextResponse.json(
      {
        error:
          "Failed to update profile",
      },
      {
        status:500,
      }
    );

  }

}