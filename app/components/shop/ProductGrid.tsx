"use client";

import ProductCard from "./ProductCard";


interface Product {

  id:string;

  name:string;

  slug:string;

  price:number;

  weight:number;

  comparePrice:number | null;

  rating:number;

  shortDescription:string | null;

  giftType:string;

  occasion:string | null;

  category:{
    name:string;
    slug:string;
  } | null;


  images:{
    imageUrl:string;
  }[];

}



interface ProductGridProps {

  products:Product[];

  selectedGiftType:string;

  selectedOccasion:string;

  sortBy:string;

  searchQuery?:string;

  loadError?:string;

  loading?:boolean;
}



export default function ProductGrid({

  products,

  selectedGiftType,
  selectedOccasion,

  sortBy,

  searchQuery="",
  loadError="",
  loading=false

}:ProductGridProps){



let filteredProducts=[...products];




if(selectedGiftType){
  filteredProducts = filteredProducts.filter(
    (product) => product.giftType === selectedGiftType,
  );
}

if(selectedOccasion){
  filteredProducts = filteredProducts.filter(
    (product) => product.occasion === selectedOccasion,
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
(product.category?.name || "")
.toLowerCase()
.includes(search)

||
(product.category?.slug || "")
.toLowerCase()
.includes(search)

||
product.giftType.toLowerCase().includes(search)

||
(product.occasion || "").toLowerCase().includes(search)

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

loading ? (
<div role="status" className="py-20 text-center text-sm text-gray-500">
  Loading gifts…
</div>
) : loadError ? (
<div className="py-20 text-center">
  <h2 className="text-2xl font-semibold text-gray-800">Gifts are unavailable</h2>
  <p className="mt-2 text-gray-500">{loadError}</p>
</div>
) : filteredProducts.length === 0 ?


(

<div className="py-20 text-center">


<h2

className="
text-2xl
font-semibold
text-gray-800
"

>

No gifts found

</h2>


<p className="mt-2 text-gray-500">

Try adjusting your filters, or check back as new gifts are added.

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