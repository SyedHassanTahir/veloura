import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { PaymentStatus } from "@prisma/client";
import { sendEmail } from "@/lib/mail";


export async function PATCH(
  req: NextRequest,
  {
    params,
  }: {
    params: Promise<{ id:string }>;
  }
) {


  try {


    const {id} = await params;


    const body = await req.json();


    const paymentStatus = body.paymentStatus as PaymentStatus;



    const order = await prisma.order.findUnique({

      where:{
        id
      }

    });



    if(!order){

      return NextResponse.json(
        {
          success:false,
          message:"Order not found"
        },
        {
          status:404
        }
      );

    }





    const updatedOrder = await prisma.order.update({

      where:{
        id
      },

      data:{
        paymentStatus
      }

    });





    // EMAIL CUSTOMER

    await sendEmail({

      to:order.email,

      subject:"Royal Zahra Payment Status Updated",

      html:`

      <div style="font-family:Arial">

      <h2>Payment Update</h2>

      <p>
      Your payment status for Royal Zahra order has been updated.
      </p>


      <p>
      <b>Order ID:</b> ${order.id}
      </p>


      <p>
      <b>Payment Status:</b> ${paymentStatus}
      </p>


      <p>
      Thank you for shopping with Royal Zahra.
      </p>


      </div>

      `

    });






    return NextResponse.json({

      success:true,

      order:updatedOrder

    });



  }
  catch(error){

    console.log(error);


    return NextResponse.json(
      {
        success:false,
        message:"Server error"
      },
      {
        status:500
      }
    );


  }


}