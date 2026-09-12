import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";


export async function GET(){

 try{

 const session = await auth();


 if(!session?.user?.id){
   return NextResponse.json(
    {
      message:"Unauthorized"
    },
    {
      status:401
    }
   )
 }


 const orders = await prisma.order.findMany({

 where:{
   userId:session.user.id
 },

 include:{
   orderItems:true
 },

 orderBy:{
   createdAt:"desc"
 }

 });


 return NextResponse.json({
   success:true,
   orders
 });


 }catch(error){

 console.log(error);

 return NextResponse.json(
 {
  message:"Server error"
 },
 {
  status:500
 }
 )

 }

}