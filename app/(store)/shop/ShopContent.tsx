"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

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

};

function isProduct(value: unknown): value is Product {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  return (
    "id" in value &&
    typeof value.id === "string" &&
    "name" in value &&
    typeof value.name === "string" &&
    "slug" in value &&
    typeof value.slug === "string" &&
    "price" in value &&
    typeof value.price === "number" &&
    "weight" in value &&
    typeof value.weight === "number" &&
    "comparePrice" in value &&
    (typeof value.comparePrice === "number" || value.comparePrice === null) &&
    "rating" in value &&
    typeof value.rating === "number" &&
    "shortDescription" in value &&
    (typeof value.shortDescription === "string" ||
      value.shortDescription === null) &&
    "giftType" in value &&
    typeof value.giftType === "string" &&
    "occasion" in value &&
    (typeof value.occasion === "string" || value.occasion === null) &&
    "images" in value &&
    Array.isArray(value.images) &&
    "category" in value &&
    (value.category === null ||
      (typeof value.category === "object" &&
        value.category !== null &&
        "name" in value.category &&
        typeof value.category.name === "string" &&
        "slug" in value.category &&
        typeof value.category.slug === "string"))
  );
}


export default function ShopContent(){

const router = useRouter();
const searchParams = useSearchParams();



const searchQuery =
searchParams.get("search") || "";



const urlGiftType =
searchParams.get("giftType") || "";

const urlOccasion = searchParams.get("occasion") || "";

const selectedGiftType = urlGiftType;
const selectedOccasion = urlOccasion;

const [products,setProducts]
=
useState<Product[]>([]);

const [loadError, setLoadError] = useState("");

const [loading, setLoading] = useState(true);


const [sortBy,setSortBy]
=
useState("newest");





useEffect(()=>{


const controller = new AbortController();
async function fetchProducts(){
  try{
    const res = await fetch("/api/products", {
      cache:"no-store",
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error("Unable to load gifts right now.");
    }
    const data: unknown = await res.json();
    if (!Array.isArray(data) || !data.every(isProduct)) {
      throw new Error("The gifts response was not in the expected format.");
    }
    setProducts(data);
    setLoadError("");
  }catch(error){
    if (error instanceof DOMException && error.name === "AbortError") {
      return;
    }
    setLoadError(error instanceof Error ? error.message : "Unable to load gifts.");
  }finally{
    setLoading(false);
  }
}
fetchProducts();
return () => controller.abort();
},[]);

function updateFilter(key: "giftType" | "occasion", value: string) {
  const params = new URLSearchParams(searchParams.toString());
  if (value) {
    params.set(key, value);
  } else {
    params.delete(key);
  }
  const query = params.toString();
  router.replace(query ? `/shop?${query}` : "/shop", { scroll: false });
}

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

selectedGiftType={selectedGiftType}

selectedOccasion={selectedOccasion}

onGiftTypeChange={(value) => updateFilter("giftType", value)}

onOccasionChange={(value) => updateFilter("occasion", value)}

/>





<SortBar

sortBy={sortBy}

onSortChange={setSortBy}

productCount={products.length}

/>






<ProductGrid

products={products}

selectedGiftType={selectedGiftType}

selectedOccasion={selectedOccasion}

sortBy={sortBy}

searchQuery={searchQuery}

loadError={loadError}

loading={loading}

/>



</>


);


}