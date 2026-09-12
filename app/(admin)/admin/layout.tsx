import { auth } from "@/auth";
import { redirect } from "next/navigation";

import Sidebar from "@/app/components/admin/Sidebar";
import Topbar from "@/app/components/admin/Topbar";


export default async function AdminLayout({
children,
}:{
children:React.ReactNode;
}){


const session = await auth();



if(!session?.user){

redirect("/admin/login");

}



if(session.user.role !== "ADMIN"){

redirect("/");

}



return (

<div className="
flex
h-screen
overflow-hidden
bg-[#f8f8f8]
">


{/* SIDEBAR */}

<Sidebar />



{/* RIGHT SIDE */}

<div className="
flex
flex-1
flex-col
lg:ml-72
overflow-hidden
">



{/* TOPBAR */}

<Topbar

name={session.user.name ?? "Admin"}

email={session.user.email ?? ""}

/>





{/* PAGE AREA */}

<main

className="
flex-1
overflow-y-auto
p-6
lg:p-8
"

>

{children}


</main>



</div>



</div>


);


}