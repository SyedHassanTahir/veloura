import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";


export async function GET(){

try{


const session = await auth();


if(!session?.user?.email){

return NextResponse.json(
{
success:false,
message:"Unauthorized"
},
{
status:401
}
);

}



const messages = await prisma.contactMessage.findMany({

where:{
email:session.user.email
},

orderBy:{
createdAt:"desc"
}

});



return NextResponse.json({

success:true,

messages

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