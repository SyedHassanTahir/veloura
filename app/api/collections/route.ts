import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


export async function GET(){

try{


const collections = await prisma.collection.findMany({

where:{
isActive:true
},

orderBy:{
createdAt:"desc"
}

});


return NextResponse.json({
collections
});


}
catch(error){

console.log(error);

return NextResponse.json(
{
message:"Failed to fetch collections"
},
{
status:500
}
);

}


}