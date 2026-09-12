"use client";


import { useState } from "react";
import { PaymentStatus } from "@prisma/client";


export default function PaymentStatusUpdate({

id,
status

}:{

id:string;

status:PaymentStatus;

}){


const [paymentStatus,setPaymentStatus]=useState(status);

const [loading,setLoading]=useState(false);



async function updateStatus(){


setLoading(true);


await fetch(

`/api/admin/orders/${id}/payment`,

{

method:"PATCH",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

paymentStatus

})

}

);



setLoading(false);


alert("Payment status updated");


}




return (

<div
className="
flex
flex-col
xl:flex-row
gap-2
w-full
max-w-xs
"
>


<select

value={paymentStatus}

onChange={(e)=>
setPaymentStatus(
e.target.value as PaymentStatus
)
}

className="
border
rounded-lg
px-3
py-2
w-full
text-sm
"


>


<option value="PENDING">
PENDING
</option>


<option value="VERIFIED">
VERIFIED
</option>


<option value="REJECTED">
REJECTED
</option>


</select>



<button

onClick={updateStatus}

disabled={loading}

className="
rounded-lg
bg-[#D4AF37]
px-4
py-2
font-semibold
text-black
text-sm
w-full
"


>

{
loading
?
"Updating..."
:
"Update"
}


</button>


</div>


);

}