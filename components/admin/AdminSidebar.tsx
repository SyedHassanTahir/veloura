import Link from "next/link";

export default function AdminSidebar(){

return (

<aside className="
w-64
bg-black
text-white
min-h-screen
p-6
">

<h1 className="
text-2xl
font-bold
text-[#C8A45D]
mb-10
">
Royal Zahra
</h1>


<nav className="space-y-5">

<Link href="/admin">
Dashboard
</Link>


<Link href="/admin/orders">
Orders
</Link>


<Link href="/admin/products">
Products
</Link>


<Link href="/admin/categories">
Categories
</Link>


<Link href="/admin/customers">
Customers
</Link>


</nav>


</aside>

);

}