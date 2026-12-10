import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

import OrderStatusUpdate from "@/app/components/admin/orders/OrderStatusUpdate";
import PaymentStatusUpdate from "@/app/components/admin/orders/PaymentStatusUpdate";


export default async function OrderDetailsPage({

params,

}:{

params: Promise<{id:string}>

}){


const {id}=await params;



const order = await prisma.order.findUnique({

where:{
id
},

include:{
orderItems:true
}

});



if(!order){

notFound();

}





return (

<div className="space-y-8">



<h1 className="text-3xl font-bold">
Order Details
</h1>





{/* Customer */}

<div className="bg-white rounded-2xl border p-6">


<h2 className="text-xl font-semibold mb-4">
Customer Information
</h2>


<p>
Name: {order.customerName}
</p>


<p>
Email: {order.email}
</p>


<p>
Phone: {order.phone}
</p>


<p>
Address: {order.address}
</p>


<p>
City: {order.city}
</p>


<p>
Postal Code: {order.postalCode}
</p>



</div>









{/* Products */}

<div className="bg-white rounded-2xl border p-6">


<h2 className="text-xl font-semibold mb-5">
Products
</h2>



{

order.orderItems.map(item=>(


<div

key={item.id}

className="flex justify-between border-b py-3"

>


<span>
{item.productName}
</span>


<span>
{item.quantity} x Rs {item.price}
</span>

{item.giftWrapped && (
  <div className="mt-1 text-xs text-gray-600">
    <p>Gift wrapped (+ PKR {item.giftWrapFee.toLocaleString()} each)</p>
    {item.recipientName && <p>Recipient: {item.recipientName}</p>}
    {item.recipientMessage && <p>Message: {item.recipientMessage}</p>}
  </div>
)}

</div>


))

}



</div>



{/* Shipping and totals */}

<div className="rounded-2xl border bg-white p-6">

<h2 className="mb-4 text-xl font-semibold">
Order Summary
</h2>

<div className="space-y-2 text-sm text-gray-700">
  <div className="flex justify-between gap-4">
    <span>Subtotal</span>
    <span>PKR {order.subtotal.toLocaleString()}</span>
  </div>
  <div className="flex justify-between gap-4">
    <span>Shipping ({order.shippingMethod})</span>
    <span>PKR {order.shippingCost.toLocaleString()}</span>
  </div>
  <div className="flex justify-between gap-4">
    <span>Gift wrapping</span>
    <span>PKR {order.giftWrapTotal.toLocaleString()}</span>
  </div>
  <div className="flex justify-between gap-4">
    <span>Total weight</span>
    <span>{order.weight.toLocaleString()} kg</span>
  </div>
  <div className="flex justify-between gap-4 border-t pt-3 text-base font-semibold text-black">
    <span>Total</span>
    <span>PKR {order.total.toLocaleString()}</span>
  </div>
</div>

</div>




{/* Payment */}

<div className="bg-white rounded-2xl border p-6">


<h2 className="text-xl font-semibold mb-4">
Payment Information
</h2>



<p>
Method: {order.paymentMethod}
</p>


<p>
Transaction ID: {order.transactionId}
</p>



<p className="mt-2">
Payment Status:
</p>


<PaymentStatusUpdate

id={order.id}

status={order.paymentStatus}

/>





{/* Payment Proof */}

<div className="mt-6">


<h3 className="font-semibold mb-3">
Payment Proof
</h3>



{

order.paymentProof ? (

<a

href={order.paymentProof}

target="_blank"

className="
inline-block
rounded-lg
bg-[#C8A45D]
px-5
py-2
font-semibold
text-black
"

>

View Payment Proof

</a>


)

:(


<p className="text-gray-500">

No payment proof uploaded.

</p>


)

}



</div>



</div>









{/* Order Status */}

<div className="bg-white rounded-2xl border p-6">


<h2 className="text-xl font-semibold mb-4">
Order Status
</h2>



<OrderStatusUpdate

id={order.id}

status={order.status}

/>



</div>






</div>


);


}