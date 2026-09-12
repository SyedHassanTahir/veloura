"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

import ShopHero from "@/app/components/shop/ShopHero";
import Breadcrumb from "@/app/components/shop/Breadcrumb";
import CategoryTabs from "@/app/components/shop/CategoryTabs";
import SortBar from "@/app/components/shop/SortBar";
import ProductGrid from "@/app/components/shop/ProductGrid";


type Product = {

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

};



export default function ShopPage(){


const searchParams = useSearchParams();



const searchQuery =
searchParams.get("search") || "";



const urlCategory =
searchParams.get("category") || "All";



const [selectedCategory,setSelectedCategory]
=
useState(urlCategory);



const [products,setProducts]
=
useState<Product[]>([]);



const [sortBy,setSortBy]
=
useState("newest");





useEffect(()=>{

setSelectedCategory(urlCategory);

},[urlCategory]);







useEffect(()=>{


async function fetchProducts(){


try{


const res = await fetch("/api/products", {
  cache:"no-store",
});


const data = await res.json();



if(Array.isArray(data)){

setProducts(data);

}



}catch(error){

console.log(error);

}


}



fetchProducts();


},[]);


useEffect(()=>{

if(searchQuery){

setTimeout(()=>{

const section =
document.getElementById("products");


if(section){

section.scrollIntoView({
behavior:"smooth",
block:"start",
});

}


},300);


}

},[searchQuery]);




return (

<>


<ShopHero />


<Breadcrumb />



<CategoryTabs

selectedCategory={selectedCategory}

onCategoryChange={setSelectedCategory}

/>





<SortBar

sortBy={sortBy}

onSortChange={setSortBy}

productCount={products.length}

/>






<ProductGrid

products={products}

selectedCategory={selectedCategory}

sortBy={sortBy}

searchQuery={searchQuery}

/>



</>


);


}