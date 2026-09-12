"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import {
  User,
  ShoppingBag,
  MapPin,
  Heart,
  Mail
} from "lucide-react";


export default function AccountPage(){

const {data:session}=useSession();


return (

<main className="
min-h-screen
bg-[#faf9f7]
px-6
pt-32
pb-16
">


<div className="
mx-auto
max-w-5xl
">


<h1 className="
text-4xl
font-bold
text-gray-900
">

Welcome, {session?.user?.name}

</h1>


<p className="mt-3 text-gray-500">
Manage your Royal Zahra account
</p>



<div className="
mt-10
grid
gap-6
sm:grid-cols-2
lg:grid-cols-4
">


<AccountCard

href="/account/profile"

icon={<User size={28}/>}

title="My Profile"

text="Manage personal information"

/>



<AccountCard

href="/account/orders"

icon={<ShoppingBag size={28}/>}

title="My Orders"

text="Track your purchases"

/>



<AccountCard

href="/account/addresses"

icon={<MapPin size={28}/>}

title="Addresses"

text="Manage delivery addresses"

/>



<AccountCard

href="/wishlist"

icon={<Heart size={28}/>}

title="Wishlist"

text="Saved products"

/>



<AccountCard

href="/account/messages"

icon={<Mail size={28}/>}

title="My Messages"

text="View support replies"

/>



</div>


</div>


</main>

)

}





function AccountCard({
href,
icon,
title,
text
}:{
href:string;
icon:React.ReactNode;
title:string;
text:string;
}){


return (

<Link
href={href}
className="
rounded-3xl
bg-white
p-6
shadow-sm
transition
hover:-translate-y-1
hover:shadow-xl
"
>

<div className="
mb-5
text-[#C8A45D]
">

{icon}

</div>


<h2 className="
text-xl
font-semibold
">

{title}

</h2>


<p className="
mt-2
text-sm
text-gray-500
">

{text}

</p>


</Link>

)

}