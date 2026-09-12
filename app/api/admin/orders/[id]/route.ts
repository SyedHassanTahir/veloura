import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { OrderStatus } from "@prisma/client";
import { sendEmail } from "@/lib/mail";


export async function PATCH(
  req: NextRequest,
  {
    params,
  }: {
    params: Promise<{ id: string }>;
  }
) {

  try {

    const { id } = await params;


    const body = await req.json();


    const status = body.status as OrderStatus;



    const order = await prisma.order.findUnique({

      where:{
        id,
      },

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
        id,
      },

      data:{
        status,
      },

    });




    // ===============================
    // SEND CUSTOMER EMAIL
    // ===============================


    await sendEmail({

      to: order.email,


      subject:
      `Your Royal Zahra Order Status Updated - ${status}`,


      html:`

      <div style="font-family:Arial">

      <h2>
      Hello ${order.customerName}
      </h2>


      <p>
      Your Royal Zahra order status has been updated.
      </p>


      <h3>
      Current Status:
      ${status}
      </h3>


      <p>
      Order ID:
      ${order.id}
      </p>



      ${
        status === "SHIPPED"
        ?
        `
        <p>
        Your order has been shipped and will reach you soon.
        </p>
        `
        :
        ""
      }



      ${
        status === "DELIVERED"
        ?
        `
        <p>
        Your order has been delivered successfully.
        </p>
        `
        :
        ""
      }



      ${
        status === "CANCELLED"
        ?
        `
        <p>
        Your order has been cancelled.
        </p>
        `
        :
        ""
      }



      <br/>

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