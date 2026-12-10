"use client";
import { signOut } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Package,
    FolderTree,
    ShoppingCart,
    Users,
    CreditCard,
    Mail,
    BarChart3,
    Settings,
    LogOut,
} from "lucide-react";

const menu = [
    {
        name: "Dashboard",
        href: "/admin",
        icon: LayoutDashboard,
    },
    {
        name: "Products",
        href: "/admin/products",
        icon: Package,
    },
    {
        name: "Categories",
        href: "/admin/categories",
        icon: FolderTree,
    },
    {
        name: "Orders",
        href: "/admin/orders",
        icon: ShoppingCart,
    },
    {
        name: "Customers",
        href: "/admin/customers",
        icon: Users,
    },
    {
        name: "Payments",
        href: "/admin/payments",
        icon: CreditCard,
    },
    {
        name: "Messages",
        href: "/admin/messages",
        icon: Mail,
    },
    {
        name: "Analytics",
        href: "/admin/analytics",
        icon: BarChart3,
    },
    {
        name: "Settings",
        href: "/admin/settings",
        icon: Settings,
    },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside
className="
hidden
lg:flex
fixed
left-0
top-0
h-screen
w-72
flex-col
bg-[#111111]
border-r
border-[#222]
text-white
"
>


{/* Logo */}

<div className="shrink-0 border-b border-[#222] p-8">

<h1 className="text-2xl font-bold text-[#C8A45D]">
Royal Zahra
</h1>


<p className="mt-1 text-sm text-gray-400">
Admin Panel
</p>


</div>





{/* Menu */}

<nav
className="
flex-1
overflow-y-auto
p-5
space-y-2
"
>


{menu.map((item)=>{

const Icon=item.icon;

const active=pathname===item.href;


return (

<Link

key={item.href}

href={item.href}

className={`
flex
items-center
gap-4
rounded-xl
px-4
py-3
transition

${
active
?
"bg-[#C8A45D] text-black font-semibold"
:
"text-gray-300 hover:bg-[#1d1d1d] hover:text-white"
}

`}

>


<Icon size={20}/>

{item.name}


</Link>

)

})}


</nav>





{/* Logout fixed bottom */}

<div
className="
shrink-0
border-t
border-[#222]
p-5
"
>


<button

onClick={()=>signOut({
callbackUrl:"/login"
})}

className="
flex
w-full
items-center
justify-center
gap-3
rounded-xl
border
border-red-500/40
bg-red-500/10
px-4
py-3
text-red-400
hover:bg-red-500
hover:text-white
"

>


<LogOut size={20}/>

Logout


</button>


</div>



</aside>
    );
}