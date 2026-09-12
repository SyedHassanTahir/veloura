import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { sendEmail } from "@/lib/mail";

export async function POST(req: Request) {

  try {


    const session = await auth();


    // 🔒 REQUIRE LOGIN
    if (!session?.user?.email) {

      return NextResponse.json(
        {
          success:false,
          message:"Please login before placing an order.",
        },
        {
          status:401,
        }
      );

    }



    const user = await prisma.user.findUnique({

      where:{
        email:session.user.email,
      },

    });



    if(!user){

      return NextResponse.json(
        {
          success:false,
          message:"User account not found.",
        },
        {
          status:401,
        }
      );

    }




    const body = await req.json();



    const {

      customerName,
      email,
      phone,
      address,
      city,
      postalCode,

      subtotal,
      total,

      cart,

      paymentMethod,
      transactionId,
      paymentProof,

    } = body;





    if(

      !customerName ||
      !email ||
      !phone ||
      !address ||
      !city ||
      !postalCode ||
      !cart ||
      cart.length===0 ||
      !paymentMethod ||
      !transactionId ||
      !paymentProof

    ){

      return NextResponse.json(

        {
          success:false,
          message:"Missing required fields.",
        },

        {
          status:400,
        }

      );

    }





    const order = await prisma.order.create({

      data:{


        // USER CONNECTED
        userId:user.id,


        customerName,

        email,

        phone,

        address,

        city,

        postalCode,


        subtotal,

        total,



        paymentMethod,

        paymentStatus:"PENDING",

        transactionId,

        paymentProof,




        orderItems:{

          create:cart.map((item:any)=>(

            {

              productId:item.id,

              productName:item.name,

              image:item.image,

              price:item.price,

              quantity:item.quantity,

            }

          ))

        }


      },



      include:{

        orderItems:true,

      }


    });
    // CUSTOMER ORDER EMAIL

await sendEmail({
  to: email,

  subject: "Your Royal Zahra Order Has Been Received 🎉",

  html: `
    <div style="font-family: Arial, sans-serif;">

      <h2>Thank you for your order, ${customerName}!</h2>

      <p>
        Your order has been successfully placed with Royal Zahra.
      </p>

      <h3>Order Details</h3>

      <p>
        <strong>Order ID:</strong> ${order.id}
      </p>

      <p>
        <strong>Total:</strong> PKR ${total.toLocaleString()}
      </p>

      <p>
        <strong>Payment Method:</strong> ${paymentMethod}
      </p>


      <h3>Shipping Address</h3>

      <p>
        ${address}<br/>
        ${city}<br/>
        ${phone}
      </p>


      <p>
        We will process your order soon.
      </p>


      <br/>

      <p>
        Royal Zahra Team
      </p>

    </div>
  `,
});



// ADMIN ORDER EMAIL

await sendEmail({

  to: "supportroyalzahra@gmail.com",

  subject: "New Order Received - Royal Zahra",

  html: `

    <div style="font-family: Arial, sans-serif;">

      <h2>New Order Received</h2>


      <h3>Customer Details</h3>

      <p>
        Name: ${customerName}
      </p>

      <p>
        Email: ${email}
      </p>

      <p>
        Phone: ${phone}
      </p>


      <h3>Order Details</h3>

      <p>
        Order ID: ${order.id}
      </p>

      <p>
        Total: PKR ${total.toLocaleString()}
      </p>

      <p>
        Payment Method: ${paymentMethod}
      </p>


    </div>

  `,

});





    return NextResponse.json({

      success:true,

      order,

    });



  }

  catch(error){


    console.error(error);



    return NextResponse.json(

      {

        success:false,

        message:"Internal server error",

      },

      {
        status:500,
      }

    );


  }

}