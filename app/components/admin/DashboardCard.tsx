import React from "react";


export default function DashboardCard({

title,
value,
description,
icon,

}:{

title:string;
value:string | number;
description:string;
icon:React.ReactNode;

}){


return (

<div
className="
rounded-2xl
border
bg-white
p-6
shadow-sm
hover:shadow-lg
transition
"
>


<div className="
flex
items-center
justify-between
">


<div>


<p className="
text-sm
text-gray-500
">

{title}

</p>



<h2 className="
mt-2
text-3xl
font-bold
">

{value}

</h2>


<p className="
mt-2
text-sm
text-gray-500
">

{description}

</p>


</div>



<div
className="
rounded-xl
bg-[#D4AF37]
p-4
text-black
"
>

{icon}

</div>



</div>


</div>


);

}