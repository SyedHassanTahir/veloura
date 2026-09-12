"use client";


import { useEffect,useState } from "react";
import CollectionCard from "./CollectionCard";


interface Category {


id:string;

name:string;

slug:string;

image:string | null;

description:string | null;


}



export default function FeaturedCollections(){



const [categories,setCategories]=useState<Category[]>([]);


const [loading,setLoading]=useState(true);




useEffect(()=>{


async function getCategories(){


try{


const res = await fetch("/api/categories");


const data = await res.json();



setCategories(data.categories || []);



}catch(error){


console.log(error);


}finally{


setLoading(false);


}


}



getCategories();



},[]);






if(loading){


return (

<p className="mt-20 text-center">

Loading collections...

</p>

);


}






return (


<section

className="
mt-20
grid
gap-8
md:grid-cols-2
lg:grid-cols-3
"
>


{

categories.map((category)=>(


<CollectionCard


key={category.id}


title={category.name}


description={
category.description ||
"Discover our premium collection."
}


image={
category.image ||
"/images/no-image.png"
}


link={`/shop?category=${category.slug}`}


/>


))


}


</section>


);


}