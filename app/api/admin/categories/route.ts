import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


// GET ACTIVE CATEGORIES ONLY

export async function GET() {

  try {

    const categories =
      await prisma.category.findMany({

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
        }

      });


    return NextResponse.json(categories);


  } catch(error){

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



// CREATE CATEGORY

export async function POST(req:Request){

try{


const body = await req.json();


const {
name,
description,
image,
}=body;



if(!name){

return NextResponse.json(
{
message:"Category name required"
},
{
status:400
}
);

}



const slug =
name
.toLowerCase()
.trim()
.replace(/\s+/g,"-")
.replace(/[^a-z0-9-]/g,"");




const exists =
await prisma.category.findFirst({

where:{
OR:[
{
name
},
{
slug
}
]
}

});



if(exists){

return NextResponse.json(
{
message:"Category already exists"
},
{
status:400
}
);

}




const category =
await prisma.category.create({

data:{

name,

slug,

description:description || null,

image:image || null,

isActive:true,

isDeleted:false,

}

});



return NextResponse.json(
category,
{
status:201
}
);



}
catch(error){

console.log(error);


return NextResponse.json(
{
message:"Failed to create category"
},
{
status:500
}
);


}

}