import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


// GET SETTINGS

export async function GET(){

try{


let settings = await prisma.storeSettings.findFirst();


if(!settings){

settings = await prisma.storeSettings.create({

data:{}

});

}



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




// SAVE SETTINGS

export async function PUT(
req:Request
){

try{


const body = await req.json();


const {

storeName,
email,
phone,
address,
jazzcash,
easypaisa,
askariBank

}=body;



let settings = await prisma.storeSettings.findFirst();



if(settings){


settings = await prisma.storeSettings.update({

where:{
id:settings.id
},

data:{


storeName,
email,
phone,
address,
jazzcash,
easypaisa,
askariBank


}


});


}
else{


settings = await prisma.storeSettings.create({

data:{


storeName,
email,
phone,
address,
jazzcash,
easypaisa,
askariBank


}

});


}




return NextResponse.json({

success:true,

settings

});



}
catch(error){

console.log(error);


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