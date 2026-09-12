import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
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


    const reply = body.reply;



    if (!reply || !reply.trim()) {

      return NextResponse.json(
        {
          success:false,
          message:"Reply is required"
        },
        {
          status:400
        }
      );

    }



    const message = await prisma.contactMessage.findUnique({

      where:{
        id
      }

    });



    if(!message){

      return NextResponse.json(
        {
          success:false,
          message:"Message not found"
        },
        {
          status:404
        }
      );

    }





    // SAVE REPLY

    const updatedMessage = await prisma.contactMessage.update({

      where:{
        id
      },

      data:{

        reply,

        isReplied:true,

        repliedAt:new Date()

      }

    });







    // SEND EMAIL

    try {


      await sendEmail({

        to: message.email,

        subject:
        `Royal Zahra Support Reply - ${message.subject}`,


        html:`

        <div style="
        font-family:Arial;
        padding:20px;
        color:#333;
        ">


        <h2 style="
        color:#D4AF37;
        ">
        Royal Zahra
        </h2>


        <p>
        Hello ${message.fullName},
        </p>


        <p>
        Thank you for contacting Royal Zahra.
        </p>


        <hr/>


        <h3>Your Message:</h3>

        <p>
        ${message.message}
        </p>



        <h3>Royal Zahra Reply:</h3>


        <div style="
        background:#f5f5f5;
        padding:15px;
        border-radius:10px;
        ">

        ${reply}

        </div>



        <br/>


        <p>
        Regards,
        <br/>
        Royal Zahra Team
        </p>


        </div>

        `

      });



      console.log(
        "CUSTOMER EMAIL SENT:",
        message.email
      );


    }
    catch(emailError){

      console.log(
        "EMAIL ERROR:",
        emailError
      );


    }





    return NextResponse.json({

      success:true,

      message:updatedMessage

    });



  }
  catch(error){


    console.log(
      "API ERROR:",
      error
    );


    return NextResponse.json(

      {
        success:false,
        message:"Server Error"
      },

      {
        status:500
      }

    );

  }


}