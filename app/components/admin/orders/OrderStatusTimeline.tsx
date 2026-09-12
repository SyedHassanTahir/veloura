import {
CheckCircle,
Clock3,
Package,
Truck,
XCircle
} from "lucide-react";

import { OrderStatus } from "@prisma/client";

const steps = [
{
label:"Pending",
status:"PENDING",
icon:Clock3,
color:"bg-yellow-500"
},
{
label:"Processing",
status:"PROCESSING",
icon:Package,
color:"bg-orange-500"
},
{
label:"Shipped",
status:"SHIPPED",
icon:Truck,
color:"bg-blue-500"
},
{
label:"Delivered",
status:"DELIVERED",
icon:CheckCircle,
color:"bg-green-500"
},
];

export default function OrderStatusTimeline({
status,
}:{
status:OrderStatus;
}){

if(status==="CANCELLED"){
return(
<div className="rounded-xl border border-red-200 bg-red-50 p-5">
<div className="flex items-center gap-3 text-red-600">

<XCircle size={28}/>

<div>

<h3 className="font-semibold">
Order Cancelled
</h3>

<p className="text-sm">
This order has been cancelled.
</p>

</div>

</div>

</div>
);
}

const currentIndex = steps.findIndex(
(step)=>step.status===status
);

return(

<div className="flex items-center justify-between">

{steps.map((step,index)=>{

const Icon=step.icon;

const completed=index<=currentIndex;

return(

<div
key={step.status}
className="flex flex-1 items-center"
>

<div className="flex flex-col items-center">

<div
className={`
h-14
w-14
rounded-full
flex
items-center
justify-center
text-white
shadow-lg

${
completed
?
step.color
:
"bg-gray-300"
}
`}
>

<Icon size={24}/>

</div>

<p
className={`
mt-2
text-sm
font-medium

${
completed
?
"text-black"
:
"text-gray-400"
}
`}
>

{step.label}

</p>

</div>

{index<steps.length-1&&(

<div
className={`
mx-3
h-1
flex-1
rounded

${
index<currentIndex
?
"bg-green-500"
:
"bg-gray-300"
}
`}
/>

)}

</div>

);

})}

</div>

);

}