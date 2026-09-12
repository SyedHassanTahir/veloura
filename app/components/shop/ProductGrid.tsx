"use client";

import ProductCard from "./ProductCard";


interface Product {

  id:string;

  name:string;

  slug:string;

  price:number;

  comparePrice:number | null;

  rating:number;

  shortDescription:string | null;


  category:{
    name:string;
    slug:string;
  };


  images:{
    imageUrl:string;
  }[];

}



interface ProductGridProps {

  products:Product[];

  selectedCategory:string;

  sortBy:string;

  searchQuery?:string;

}



export default function ProductGrid({

  products,

  selectedCategory,

  sortBy,

  searchQuery=""

}:ProductGridProps){



let filteredProducts=[...products];




// CATEGORY FILTER

if(selectedCategory !== "All"){


filteredProducts = filteredProducts.filter(

(product)=>

product.category.slug === selectedCategory

);


}




// SEARCH FILTER

if(searchQuery.trim()){


const search = searchQuery.toLowerCase();



filteredProducts = filteredProducts.filter(

(product)=>

product.name
.toLowerCase()
.includes(search)

||

product.slug
.toLowerCase()
.includes(search)

||

product.category.name
.toLowerCase()
.includes(search)

||

product.category.slug
.toLowerCase()
.includes(search)

);


}




// SORTING

switch(sortBy){


case "price-low":

filteredProducts.sort(

(a,b)=>a.price-b.price

);

break;



case "price-high":

filteredProducts.sort(

(a,b)=>b.price-a.price

);

break;



case "best":

filteredProducts.sort(

(a,b)=>b.rating-a.rating

);

break;



default:

break;


}





return (

<section

id="products"

className="
mx-auto
max-w-7xl
px-6
py-12
"

>


{

filteredProducts.length === 0 ?


(

<div className="py-20 text-center">


<h2

className="
text-2xl
font-semibold
text-gray-800
"

>

No products found

</h2>


<p className="mt-2 text-gray-500">

Try selecting another category

</p>


</div>


)


:


(

<div

className="
grid
grid-cols-1
gap-6
sm:grid-cols-2
lg:grid-cols-3
xl:grid-cols-4
"

>


{

filteredProducts.map((product)=>(


<ProductCard

key={product.id}

product={product}

/>


))


}


</div>


)


}


</section>

);


}