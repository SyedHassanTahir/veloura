import { prisma } from "@/lib/prisma";
import PaymentStatusUpdate from "@/app/components/admin/orders/PaymentStatusUpdate";


export default async function PaymentsPage(){


const orders = await prisma.order.findMany({

where:{
paymentMethod:{
not:null
}
},

orderBy:{
createdAt:"desc"
},

select:{

id:true,

customerName:true,

email:true,

total:true,

paymentMethod:true,

paymentStatus:true,

transactionId:true,

paymentProof:true,

createdAt:true,

}

});



return (

<div className="space-y-8 overflow-hidden">


<div>

<h1 className="text-3xl font-bold">
Payments
</h1>


<p className="text-gray-500 mt-2">
Manage customer payments
</p>

</div>





<div className="
bg-white
rounded-2xl
border
overflow-x-auto
">


<div className="overflow-x-auto">


<table className="w-full min-w-[900px]">


<thead className="bg-gray-100">


<tr className="text-left">


<th className="px-6 py-4">
Customer
</th>


<th className="px-6 py-4">
Amount
</th>


<th className="px-6 py-4">
Method
</th>


<th className="px-6 py-4">
Transaction ID
</th>

<th className="px-6 py-4">
Payment Proof
</th>

<th className="px-6 py-4">
Payment Status
</th>


<th className="px-6 py-4">
Action
</th>


</tr>


</thead>





<tbody>


{
orders.length === 0 ?


<tr>

<td
colSpan={7}
className="text-center py-10 text-gray-500"
>

No payments found.

</td>

</tr>


:


orders.map((order)=>(


<tr
key={order.id}
className="border-t"
>




<td className="px-6 py-4">


<p className="font-medium">
{order.customerName}
</p>


<p className="text-sm text-gray-500">
{order.email}
</p>


</td>






<td className="px-6 py-4 whitespace-nowrap">

Rs {order.total}

</td>






<td className="px-6 py-4">

{order.paymentMethod}

</td>






<td className="px-6 py-4 max-w-[180px] truncate">

{order.transactionId}

</td>

<td className="px-6 py-4">

{
order.paymentProof ? (

<a
href={order.paymentProof}
target="_blank"
className="
text-blue-600
underline
font-medium
"
>
View Proof
</a>

)

:

(

<span className="text-gray-400">
No Proof
</span>

)

}

</td>





<td className="px-6 py-4">


<span

className={`
rounded-full
px-3
py-1
text-sm
font-medium

${
order.paymentStatus === "VERIFIED"

?

"bg-green-100 text-green-700"

:

order.paymentStatus === "REJECTED"

?

"bg-red-100 text-red-700"

:

"bg-yellow-100 text-yellow-700"

}

`}

>

{order.paymentStatus}

</span>



</td>








<td className="px-6 py-4">


<div className="min-w-[260px]">


<PaymentStatusUpdate

id={order.id}

status={order.paymentStatus}

/>


</div>



</td>







</tr>


))

}



</tbody>


</table>


</div>


</div>



</div>

);


}