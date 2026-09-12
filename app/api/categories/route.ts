import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


export async function GET(){

try{


const categories = await prisma.category.findMany({

where:{

isActive:true,

isDeleted:false,

},


orderBy:{

createdAt:"desc",

},


select:{


id:true,

name:true,

slug:true,

image:true,

description:true,


}



});


return NextResponse.json({

categories

});



}catch(error){


console.log(error);


return NextResponse.json(

{
message:"Failed to fetch categories"
},

{
status:500
}

);


}


}