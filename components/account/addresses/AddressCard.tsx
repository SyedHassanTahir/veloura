type AddressProps = {
  id:string;
  fullName:string;
  phone:string;
  address:string;
  city:string;
  province:string;
  postalCode?:string;
  type:"HOME"|"OFFICE"|"OTHER";
  isDefault:boolean;

  onEdit:(address:any)=>void;
  onDelete:(id:string)=>void;
};



export default function AddressCard({

id,
fullName,
phone,
address,
city,
province,
postalCode,
type,
isDefault,
onEdit,
onDelete

}:AddressProps){


const title =
type.charAt(0)+type.slice(1).toLowerCase();



return (

<div
className="
rounded-3xl
border
bg-white
p-6
shadow-sm
transition
hover:shadow-lg
"
>


{/* Header */}

<div className="flex items-center justify-between">


<div className="flex items-center gap-3">


<div
className="
flex
h-12
w-12
items-center
justify-center
rounded-full
bg-[#f5efe6]
text-xl
"
>

{
type==="HOME"
?
"🏠"
:
type==="OFFICE"
?
"🏢"
:
"📍"
}

</div>


<div>

<h3 className="text-lg font-semibold">
{title}
</h3>


<p className="text-sm text-gray-500">
Delivery Address
</p>


</div>


</div>



{
isDefault &&

<span
className="
rounded-full
bg-black
px-3
py-1
text-xs
text-white
"
>
Default
</span>

}


</div>





{/* Details */}

<div
className="
mt-6
space-y-4
text-sm
"
>


<div>

<p className="font-medium text-gray-500">
Full Name
</p>

<p className="text-gray-900">
{fullName}
</p>

</div>




<div>

<p className="font-medium text-gray-500">
Phone
</p>

<p className="text-gray-900">
{phone}
</p>

</div>





<div>

<p className="font-medium text-gray-500">
Address
</p>

<p className="text-gray-900">
{address}
</p>

</div>





<div>

<p className="font-medium text-gray-500">
Location
</p>

<p className="text-gray-900">

{city}, {province}

{
postalCode &&
` - ${postalCode}`
}

</p>

</div>



</div>





{/* Buttons */}

<div
className="
mt-6
flex
gap-3
"
>


<button

onClick={()=>onEdit({

id,
fullName,
phone,
address,
city,
province,
postalCode,
type,
isDefault

})}

className="
rounded-xl
border
px-5
py-2
text-sm
hover:bg-gray-100
"

>

Edit

</button>




<button

onClick={()=>onDelete(id)}

className="
rounded-xl
bg-red-500
px-5
py-2
text-sm
text-white
hover:bg-red-600
"

>

Delete

</button>


</div>



</div>

)

}