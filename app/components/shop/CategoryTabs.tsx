"use client";


import {useEffect,useState} from "react";


interface Category{

id:string;

name:string;

slug:string;

}



interface Props{

selectedCategory:string;

onCategoryChange:(category:string)=>void;

}




export default function CategoryTabs({

selectedCategory,

onCategoryChange,

}:Props){



const [categories,setCategories]
=
useState<Category[]>([]);



useEffect(()=>{


async function loadCategories(){


try{


const res =
await fetch("/api/categories");


const data =
await res.json();



if(Array.isArray(data)){

setCategories(data);

}



}catch(error){

console.log(error);

}



}



loadCategories();


},[]);





return (

<div
className="
mt-9
flex
flex-wrap
justify-center
gap-4
"
>




{/* <button

onClick={()=>onCategoryChange("All")}


className={`
rounded-full
px-8
py-2
text-sm
font-semibold
transition

${
selectedCategory==="All"

?

"bg-[#D4AF37] text-black shadow-lg"

:

"border border-[#D4AF37] bg-white text-gray-800"

}

`}

>


All Products


</button> */}






{

categories.map((category)=>(


<button

key={category.id}


onClick={()=>onCategoryChange(category.slug)}



className={`

rounded-full

px-7

py-3

text-sm

font-semibold

transition


${
selectedCategory===category.slug

?

"bg-[#D4AF37] text-black shadow-lg"

:

"border border-[#D4AF37] bg-white"

}

`}


>


{category.name}


</button>



))


}





</div>


);


}