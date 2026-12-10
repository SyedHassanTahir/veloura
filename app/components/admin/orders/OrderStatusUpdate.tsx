"use client";


import { useState } from "react";
import { OrderStatus } from "@prisma/client";
import { useRouter } from "next/navigation";


export default function OrderStatusUpdate({

id,

status,

}:{

id:string;

status:OrderStatus;

}){


const router = useRouter();


const [value,setValue]=useState(status);

const [loading,setLoading]=useState(false);



async function updateStatus(){


setLoading(true);


await fetch(`/api/admin/orders/${id}`,{

method:"PATCH",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

status:value

})

});



setLoading(false);


router.refresh();


}




return (

<div className="flex items-center gap-4">


<select

value={value}

onChange={(e)=>setValue(e.target.value as OrderStatus)}

className="
border
rounded-lg
px-4
py-2
"

>


<option value="PENDING">
Pending
</option>


<option value="PROCESSING">
Processing
</option>


<option value="SHIPPED">
Shipped
</option>


<option value="DELIVERED">
Delivered
</option>


<option value="CANCELLED">
Cancelled
</option>



</select>




<button

onClick={updateStatus}

disabled={loading}

className="
rounded-lg
bg-[#C8A45D]
px-5
py-2
font-semibold
text-black
"

>

{
loading
?
"Updating..."
:
"Update Status"
}


</button>



</div>


);

}