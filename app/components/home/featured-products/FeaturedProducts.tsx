import Link from "next/link";
import ProductCard from "./ProductCard";


interface Product {


id:string;

name:string;

slug:string;

price:number;

comparePrice:number | null;

rating:number;


category:{
name:string;
} | null;



images:{
imageUrl:string;
}[];

}



interface FeaturedProductProps{

products:Product[];

}



export default function FeaturedProducts({

products,

}:FeaturedProductProps){



return (

<section className="bg-white py-16">


<div className="mx-auto max-w-7xl px-6">



<div className="text-center">


<p className="text-sm font-semibold uppercase tracking-[0.35em] text-gray-500">

FEATURED COLLECTION

</p>



<h2 className="mt-4 text-5xl font-bold text-gray-900">

Luxury Essentials

</h2>



<p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-500">

Discover our handpicked premium products crafted
for those who appreciate elegance and timeless style.

</p>


</div>





<div className="mt-16 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">


{

products.map((product)=>(


<ProductCard

key={product.id}

product={{

...product,


category:{

name:
product.category?.name || "Luxury"

}

}}


/>


))

}


</div>





<div className="mt-14 text-center">


<Link

href="/shop"

className="
inline-flex
rounded-full
border
border-black
px-8
py-4
font-semibold
transition
hover:bg-black
hover:!text-white
"

>

View All Collection

</Link>


</div>



</div>


</section>


);


}