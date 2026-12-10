import CategoryCard from "./CategoryCard";
import { giftCategories } from "@/lib/gift-marketplace";

export default function Categories() {


return (

<section className="bg-[#FAF7F2] py-16 sm:py-20">


<div className="mx-auto max-w-7xl px-6">



<div className="text-center">


<p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8c7950] sm:text-sm">

GIFT BY MOMENT

</p>



<h2 className="mt-4 font-serif text-3xl font-medium text-[#111111] sm:text-4xl">

Thoughtful gifts for every occasion

</h2>



<p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#70695c]">

Find the right way to celebrate, surprise and say you care.

</p>


</div>




<div className="mt-9 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-4">


{
giftCategories.map((category)=>(


<CategoryCard

key={category.slug}

category={category}

/>


))
}


</div>


</div>


</section>

);


}