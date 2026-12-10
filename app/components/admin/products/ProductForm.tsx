"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Upload, X } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { giftOccasions, giftTypes } from "@/lib/gift-marketplace";


type Category = {
  id: string;
  name: string;
  slug: string;
};


type Product = {
  id: string;
  name: string;
  slug: string;
  categoryId: string | null;
  giftType: string | null;
  occasion: string | null;
  price: number;
  weight: number;
  comparePrice: number | null;
  stock: number;
  sku: string | null;
  shortDescription: string | null;
  description: string;
  featured: boolean;
  giftWrapAvailable: boolean;
  giftWrapPrice: number;
  giftPackaging: string | null;
  isTrending: boolean;
  isBestSeller: boolean;
  isActive: boolean;

  images:{
    id:string;
    imageUrl:string;
  }[];
};



type ProductFormData = {

  name:string;

  slug:string;

  categoryId:string | null;

  giftType:string;

  occasion:string;

  price:number;

  weight:number;

  comparePrice?:number;

  stock:number;

  sku?:string;

  shortDescription?:string;

  description:string;

  featured:boolean;

  giftWrapAvailable:boolean;

  giftWrapPrice:number;

  giftPackaging?:string;

  isTrending:boolean;

  isBestSeller:boolean;

  isActive:boolean;

};



export default function ProductForm({

product,

}:{

product?:Product;

}) {


const router = useRouter();



const [categories,setCategories]=useState<Category[]>([]);


const [images,setImages]=useState<string[]>(

product?.images.map(
(image)=>image.imageUrl
) || []

);



const [uploading,setUploading]=useState(false);




const {
register,
setValue,
handleSubmit,
reset,
}=useForm<ProductFormData>({


defaultValues:{


name:product?.name || "",


slug:product?.slug || "",


categoryId: product?.categoryId ?? null,

giftType: product?.giftType ?? "",

occasion: product?.occasion ?? "",


price:product?.price || 0,

weight:product?.weight ?? 1,

comparePrice:
product?.comparePrice || undefined,


stock:
product?.stock || 0,


sku:
product?.sku || "",


shortDescription:
product?.shortDescription || "",


description:
product?.description || "",


featured:
product?.featured || false,

giftWrapAvailable:
product?.giftWrapAvailable ?? false,

giftWrapPrice:
product?.giftWrapPrice ?? 0,

giftPackaging:
product?.giftPackaging ?? "",

isTrending:
product?.isTrending ?? false,

isBestSeller:
product?.isBestSeller ?? false,


isActive:
product?.isActive ?? true,


}


});

useEffect(() => {

  async function fetchCategories() {

    try {

      const res = await fetch(
        "/api/admin/categories",
        {
          cache: "no-store",
        }
      );


      const data = await res.json();


      if(Array.isArray(data)){

        setCategories(data);

      }
      else{

        setCategories([]);

      }


    } catch(error){

      console.log(
        "Category fetch error:",
        error
      );

      setCategories([]);

    }

  }


  fetchCategories();


}, []);

useEffect(()=>{

if(product){

reset({

name: product.name,

slug: product.slug,

categoryId: product.categoryId ?? null,

giftType: product.giftType ?? "",

occasion: product.occasion ?? "",

price: product.price,

weight: product.weight,

comparePrice: product.comparePrice ?? undefined,

stock: product.stock,

sku: product.sku ?? "",

shortDescription: product.shortDescription ?? "",

description: product.description,

featured: product.featured,

giftWrapAvailable: product.giftWrapAvailable,

giftWrapPrice: product.giftWrapPrice,

giftPackaging: product.giftPackaging ?? "",

isTrending: product.isTrending,

isBestSeller: product.isBestSeller,

isActive: product.isActive,

});

}

},[product, reset]);




function createSlug(value:string){


return value

.toLowerCase()

.trim()

.replace(/\s+/g,"-")

.replace(/[^\w-]+/g,"");


}







function removeImage(url:string){


setImages(prev=>

prev.filter(
(image)=>image!==url
)

);


}








async function uploadImages(files:FileList){


try{


setUploading(true);


const uploaded:string[]=[];



for(const file of Array.from(files)){


const formData=new FormData();


formData.append(
"file",
file
);



formData.append(
"folder",
"royal-zahra/products"
);



const res=await fetch(

"/api/upload",

{

method:"POST",

body:formData,

}

);



const data=await res.json();



if(data.url){

uploaded.push(data.url);

}



}



setImages(prev=>[

...prev,

...uploaded,

]);



}

catch(error){


console.log(error);

alert(
"Image upload failed"
);


}

finally{


setUploading(false);


}


}







async function onSubmit(
data:ProductFormData
){


const payload={

...data,

occasion: data.occasion || null,

images,

price:Number(data.price),

comparePrice:
data.comparePrice
?
Number(data.comparePrice)
:
null,

stock:Number(data.stock),

weight:Number(data.weight),

};




const url = product

?

`/api/admin/products/${product.id}`

:

"/api/admin/products";





const method = product

?

"PATCH"

:

"POST";





const res = await fetch(

url,

{

method,

headers:{

"Content-Type":"application/json",

},

body:JSON.stringify(payload),

}

);




if(!res.ok){


alert(

product

?

"Failed to update product"

:

"Failed to create product"

);


return;


}





alert(

product

?

"Product updated successfully"

:

"Product created successfully"

);



router.push(
"/admin/products"
);


router.refresh();


}
return (

<form

onSubmit={handleSubmit(onSubmit)}

className="space-y-8"

>



<div className="grid gap-6 md:grid-cols-2">



<div>

<label className="mb-2 block font-medium">
Product Name
</label>


<input

{...register("name",{

onChange(e){

if(!product){

setValue(
"slug",
createSlug(e.target.value)
);

}

}

})}

className="w-full rounded-xl border p-3"

/>

</div>





<div>

<label className="mb-2 block font-medium">
Slug
</label>


<input

readOnly

{...register("slug")}

className="
w-full
rounded-xl
border
bg-gray-100
p-3
"

/>

</div>






<div>

<label className="mb-2 block font-medium">
Category
</label>

<select
{...register("categoryId")}
className="
w-full
rounded-xl
border
p-3
"
>

<option value="">
No Category
</option>

{
categories.map((category)=>(

<option
key={category.id}
value={category.id}
>
{category.name}
</option>

))
}

</select>


</div>


<div>

<label className="mb-2 block font-medium">
Gift Type
</label>

<select
{...register("giftType", { required: true })}
required
className="
w-full
rounded-xl
border
p-3
"
>
<option value="">Select a gift type</option>
{giftTypes.map((giftType) => (
  <option key={giftType} value={giftType}>
    {giftType}
  </option>
))}
</select>

</div>


<div>

<label className="mb-2 block font-medium">
Occasion
</label>

<select
{...register("occasion")}
className="
w-full
rounded-xl
border
p-3
"
>
<option value="">Any occasion</option>
{giftOccasions.map((occasion) => (
  <option key={occasion} value={occasion}>
    {occasion}
  </option>
))}
</select>

</div>





<div>

<label className="mb-2 block font-medium">
SKU
</label>


<input

{...register("sku")}

className="
w-full
rounded-xl
border
p-3
"

/>

</div>







<div>

<label className="mb-2 block font-medium">
Price
</label>


<input

type="number"

{...register("price",{

valueAsNumber:true

})}

className="
w-full
rounded-xl
border
p-3
"

/>

</div>







<div>

<label className="mb-2 block font-medium">
Compare Price
</label>


<input

type="number"

{...register("comparePrice",{

valueAsNumber:true

})}

className="
w-full
rounded-xl
border
p-3
"

/>

</div>







<div>

<label className="mb-2 block font-medium">
Weight (kg)
</label>

<input

type="number"

min="0.01"

step="0.01"

{...register("weight",{

valueAsNumber:true,

min:0.01,

required:true,

})}

className="
w-full
rounded-xl
border
p-3
"

/>

</div>





<div>

<label className="mb-2 block font-medium">
Stock
</label>


<input

type="number"

{...register("stock",{

valueAsNumber:true

})}

className="
w-full
rounded-xl
border
p-3
"

/>

</div>



</div>



<div className="grid gap-6 rounded-2xl border border-[#e7e1d5] bg-[#FAF7F2] p-5 md:grid-cols-2">
  <div>
    <label className="mb-2 block font-medium">Gift Packaging</label>
    <input
      {...register("giftPackaging")}
      maxLength={150}
      placeholder="e.g. Rigid keepsake box with satin ribbon"
      className="w-full rounded-xl border bg-white p-3"
    />
  </div>

  <div>
    <label className="mb-2 block font-medium">Gift Wrap Fee (PKR)</label>
    <input
      type="number"
      min="0"
      step="1"
      {...register("giftWrapPrice", { valueAsNumber: true, min: 0 })}
      className="w-full rounded-xl border bg-white p-3"
    />
  </div>

  <div className="flex flex-wrap gap-x-8 gap-y-3 md:col-span-2">
    <label className="flex items-center gap-3">
      <input type="checkbox" {...register("giftWrapAvailable")} />
      Gift wrapping available
    </label>
    <label className="flex items-center gap-3">
      <input type="checkbox" {...register("isTrending")} />
      Trending gift
    </label>
    <label className="flex items-center gap-3">
      <input type="checkbox" {...register("isBestSeller")} />
      Best seller
    </label>
  </div>
</div>





{/* IMAGE UPLOAD */}


<div>


<label className="mb-3 block font-medium">

Product Images

</label>




<label

className="
group
flex
cursor-pointer
flex-col
items-center
justify-center
rounded-2xl
border-2
border-dashed
border-gray-300
bg-gray-50
p-10
transition
hover:border-[#C8A45D]
hover:bg-yellow-50
"

>


<Upload

size={40}

className="
mb-4
text-gray-400
group-hover:text-[#C8A45D]
"

/>



<p className="font-medium">

Click to upload images

</p>



<p className="mt-2 text-sm text-gray-400">

PNG, JPG supported

</p>





<input

type="file"

multiple

accept="image/*"

className="hidden"

onChange={(e)=>{


if(e.target.files){

uploadImages(e.target.files);

}


}}

/>



</label>







{

uploading && (

<p className="mt-3 text-gray-500">

Uploading images...

</p>

)

}







<div

className="
mt-6
grid
grid-cols-2
gap-5
sm:grid-cols-4
"

>


{

images.map((image)=>(


<div

key={image}

className="
group
relative
overflow-hidden
rounded-xl
border
"

>


<Image
src={image}
alt="Product image preview"
fill
sizes="(max-width: 640px) 50vw, 25vw"
className="object-cover"
/>





<button

type="button"

onClick={()=>removeImage(image)}

className="
absolute
right-2
top-2
rounded-full
bg-white
p-2
shadow
opacity-0
transition
group-hover:opacity-100
"

>


<X size={16}/>


</button>




</div>


))


}



</div>


</div>







<div>

<label className="mb-2 block font-medium">

Short Description

</label>


<textarea

rows={3}

{...register("shortDescription")}

className="
w-full
rounded-xl
border
p-3
"

/>


</div>








<div>

<label className="mb-2 block font-medium">

Description

</label>


<textarea

rows={7}

{...register("description")}

className="
w-full
rounded-xl
border
p-3
"

/>


</div>







<div className="flex gap-8">



<label className="flex items-center gap-3">


<input

type="checkbox"

{...register("featured")}

/>


Featured Product


</label>






<label className="flex items-center gap-3">


<input

type="checkbox"

{...register("isActive")}

/>


Active Product


</label>



</div>







<button

className="
rounded-xl
bg-[#C8A45D]
px-8
py-3
font-semibold
text-black
"

>


{
product
?
"Update Product"
:
"Save Product"
}



</button>





</form>

);

}