import CategoryCard from "./CategoryCard";


interface Category {

id:string;

name:string;

slug:string;

image:string|null;

description:string|null;

}


interface CategoriesProps {

categories:Category[];

}



export default function Categories({

categories,

}:CategoriesProps){


return (

<section className="bg-white py-16">


<div className="mx-auto max-w-7xl px-6">



<div className="text-center">


<p className="text-sm font-semibold uppercase tracking-[0.35em] text-gray-500">

SHOP BY CATEGORY

</p>



<h2 className="mt-4 text-4xl font-bold text-gray-900">

Find Your Perfect Collection

</h2>



<p className="mx-auto mt-5 max-w-2xl text-lg text-gray-500">

Discover premium collections curated for elegance and luxury.

</p>


</div>




<div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">


{
categories.map((category)=>(


<CategoryCard

key={category.id}

category={category}

/>


))
}


</div>


</div>


</section>

);


}