import nodemailer from "nodemailer";


export const transporter = nodemailer.createTransport({

host:"smtp.gmail.com",

port:587,

secure:false,


auth:{

user:process.env.EMAIL_USER,

pass:process.env.EMAIL_PASS,

}

});



interface SendMailOptions{

to:string;

subject:string;

html:string;

}



export async function sendEmail({

to,

subject,

html

}:SendMailOptions){


await transporter.verify();


await transporter.sendMail({

from:`"Royal Zahra" <${process.env.EMAIL_USER}>`,

to,

subject,

html,

});


}