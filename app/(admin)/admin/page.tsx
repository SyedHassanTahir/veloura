import { prisma } from "@/lib/prisma";
import DashboardCard from "@/app/components/admin/DashboardCard";

import {
Users,
ShoppingBag,
DollarSign,
Clock,
Package,
CreditCard
} from "lucide-react";


export default async function AdminDashboard(){


const customers = await prisma.user.count({

where:{
role:"CUSTOMER"
}

});



const orders = await prisma.order.count();



const pendingOrders = await prisma.order.count({

where:{
status:"PENDING"
}

});



const products = await prisma.product.count();



const pendingPayments = await prisma.order.count({

where:{
paymentStatus:"PENDING"
}

});



const revenue = await prisma.order.aggregate({

_sum:{
total:true
},

where:{
status:"DELIVERED"
}

});




const recentOrders = await prisma.order.findMany({

take:5,

orderBy:{
createdAt:"desc"
},

select:{
id:true,
customerName:true,
total:true,
status:true
}

});





return (


<div className="space-y-10">



<div>

<h1 className="text-3xl font-bold">

Royal Zahra Dashboard

</h1>


<p className="mt-2 text-gray-500">

Welcome Admin

</p>


</div>






{/* CARDS */}


<div
className="
grid
gap-6
md:grid-cols-2
xl:grid-cols-3
"
>


<DashboardCard

title="Customers"

value={customers}

description="Registered customers"

icon={<Users size={25}/>}

/>



<DashboardCard

title="Orders"

value={orders}

description="Total orders"

icon={<ShoppingBag size={25}/>}

/>




<DashboardCard

title="Revenue"

value={`Rs ${revenue._sum.total || 0}`}

description="Completed sales"

icon={<DollarSign size={25}/>}

/>




<DashboardCard

title="Pending Orders"

value={pendingOrders}

description="Waiting processing"

icon={<Clock size={25}/>}

/>




<DashboardCard

title="Products"

value={products}

description="Active products"

icon={<Package size={25}/>}

/>




<DashboardCard

title="Pending Payments"

value={pendingPayments}

description="Need verification"

icon={<CreditCard size={25}/>}

/>



</div>







{/* RECENT ORDERS */}


<div className="
rounded-2xl
border
bg-white
overflow-hidden
">


<div className="p-6">

<h2 className="text-xl font-semibold">

Recent Orders

</h2>

</div>



<table className="w-full">


<thead className="bg-gray-100">

<tr>

<th className="px-6 py-4 text-left">
Customer
</th>


<th className="px-6 py-4 text-left">
Amount
</th>


<th className="px-6 py-4 text-left">
Status
</th>


</tr>

</thead>




<tbody>


{
recentOrders.map(order=>(


<tr
key={order.id}
className="border-t"
>


<td className="px-6 py-4">

{order.customerName}

</td>


<td className="px-6 py-4">

Rs {order.total}

</td>


<td className="px-6 py-4">

{order.status}

</td>



</tr>


))

}



</tbody>


</table>



</div>






</div>


);


}