"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Upload, X } from "lucide-react";
import { useRouter } from "next/navigation";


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
  price: number;
  comparePrice: number | null;
  stock: number;
  sku: string | null;
  shortDescription: string | null;
  description: string;
  featured: boolean;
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

  price:number;

  comparePrice?:number;

  stock:number;

  sku?:string;

  shortDescription?:string;

  description:string;

  featured:boolean;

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


price:product?.price || 0,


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

price: product.price,

comparePrice: product.comparePrice ?? undefined,

stock: product.stock,

sku: product.sku ?? "",

shortDescription: product.shortDescription ?? "",

description: product.description,

featured: product.featured,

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
"veloura/products"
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

images,

price:Number(data.price),

comparePrice:
data.comparePrice
?
Number(data.comparePrice)
:
null,

stock:Number(data.stock),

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
hover:border-[#D4AF37]
hover:bg-yellow-50
"

>


<Upload

size={40}

className="
mb-4
text-gray-400
group-hover:text-[#D4AF37]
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


<img

src={image}

alt="product"

className="
h-32
w-full
object-cover
"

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
bg-[#D4AF37]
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