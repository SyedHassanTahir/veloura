"use client";

import { useEffect,useState } from "react";


export default function MessagesPage(){


const [messages,setMessages]=useState<any[]>([]);



useEffect(()=>{


fetch("/api/account/messages")
.then(res=>res.json())
.then(data=>{

setMessages(data.messages || []);

});


},[]);



return (

<main className="min-h-screen bg-[#faf9f7] px-6 pt-32 pb-16">


<div className="mx-auto max-w-5xl">


<h1 className="text-3xl font-bold">
My Messages
</h1>


<p className="mt-2 text-gray-500">
View your support conversations
</p>




<div className="mt-8 space-y-6">


{
messages.length===0 ?


<div className="bg-white rounded-2xl p-6">
No messages found.
</div>


:


messages.map((msg)=>(


<div
key={msg.id}
className="bg-white rounded-2xl border p-6"
>


<h2 className="font-semibold text-xl">
{msg.subject}
</h2>


<p className="mt-4 text-gray-700 whitespace-pre-wrap">
{msg.message}
</p>




<div className="mt-5 border-t pt-5">


<h3 className="font-semibold">
Royal Zahra Reply:
</h3>


{

msg.reply ?


<p className="mt-2 bg-green-50 p-4 rounded-xl whitespace-pre-wrap">
{msg.reply}
</p>


:

<p className="text-gray-500 mt-2">
Waiting for response...
</p>


}


</div>



</div>


))


}



</div>


</div>


</main>


);


}