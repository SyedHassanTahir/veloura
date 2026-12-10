import Link from "next/link";
import ProductCard from "./ProductCard";


interface Product {


id:string;

name:string;

slug:string;

price:number;

weight:number;

comparePrice:number | null;

rating:number;


category:{
name:string;
} | null;

giftType:string | null;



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

<section className="bg-white py-16 sm:py-20">


<div className="mx-auto max-w-7xl px-6">



<div className="text-center">


<p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8c7950] sm:text-sm">

THE ROYAL ZAHRA GIFT EDIT

</p>



<h2 className="mt-4 font-serif text-3xl font-medium text-[#111111] sm:text-4xl">

Gifts worth remembering

</h2>



<p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#70695c]">

Carefully chosen pieces, ready to make someone feel truly special.

</p>


</div>





<div className="mt-16 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">


{

products.length > 0 ? products.map((product)=>(


<ProductCard

key={product.id}

product={product}


/>


)) : (
<p className="col-span-full py-10 text-center text-sm text-[#70695c]">
  Our gift edit is being prepared. Please check back soon.
</p>
)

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

Explore all gifts

</Link>


</div>



</div>


</section>


);


}