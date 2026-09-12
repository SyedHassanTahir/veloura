import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


export async function GET(){

try{


const settings = await prisma.storeSettings.findFirst({

select:{
jazzcash:true,
easypaisa:true,
askariBank:true
}

});


return NextResponse.json({

settings

});


}
catch(error){

console.log(error);


return NextResponse.json(
{
message:"Server Error"
},
{
status:500
}
);


}


}