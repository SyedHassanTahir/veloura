"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { Upload, X } from "lucide-react";
import { useRouter } from "next/navigation";


type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
};



type CategoryFormData = {

  name:string;

  slug:string;

  description:string;

};




export default function CategoryForm({

  category,

}:{

  category?:Category;

}) {


const router = useRouter();


const [image,setImage] = useState(
  category?.image || ""
);


const [uploading,setUploading] = useState(false);





const {

register,

setValue,

handleSubmit,

}=useForm<CategoryFormData>({

defaultValues:{

name:category?.name || "",

slug:category?.slug || "",

description:category?.description || "",

}

});








function createSlug(value:string){

return value

.toLowerCase()

.trim()

.replace(/\s+/g,"-")

.replace(/[^\w-]+/g,"");

}









async function uploadImage(file:File){


try{


setUploading(true);



const formData = new FormData();



formData.append(
"file",
file
);



formData.append(
"folder",
"royal-zahra/categories"
);




const res = await fetch(

"/api/upload",

{

method:"POST",

body:formData,

}

);




const data = await res.json();



if(data.url){

setImage(data.url);

}



}

catch(error){

console.log(error);

alert("Image upload failed");

}

finally{

setUploading(false);

}


}







function removeImage(){

setImage("");

}







async function onSubmit(data:CategoryFormData){


const categoryData = {

  ...data,

  image,

};



const response = await fetch(
  "/api/admin/categories",
  {
    method:"POST",

    headers:{
      "Content-Type":"application/json",
    },

    body:JSON.stringify(categoryData),
  }
);



if(!response.ok){

  alert("Failed to create category");

  return;

}



alert("Category created successfully");


router.push("/admin/categories");

router.refresh();


}









return (

<form

onSubmit={handleSubmit(onSubmit)}

className="space-y-8"

>





<div>


<label className="mb-2 block font-medium">

Category Name

</label>



<input

{...register("name",{


onChange(e){

setValue(

"slug",

createSlug(e.target.value)

);

}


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

Category Image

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

Click to upload category image

</p>


<p className="mt-2 text-sm text-gray-400">

PNG, JPG supported

</p>




<input

type="file"

accept="image/*"

className="hidden"


onChange={(e)=>{


if(e.target.files?.[0]){

uploadImage(
e.target.files[0]
);

}


}}


/>



</label>






{
uploading && (

<p className="mt-3 text-gray-500">

Uploading image...

</p>

)

}





{
image && (

<div className="
mt-5
relative
w-fit
overflow-hidden
rounded-xl
border
">


<img

src={image}

alt="category"

className="
h-32
w-32
object-cover
"

/>



<button

type="button"

onClick={removeImage}

className="
absolute
right-2
top-2
rounded-full
bg-white
p-2
shadow
"

>

<X size={16}/>


</button>



</div>

)

}




</div>









<div>


<label className="mb-2 block font-medium">

Description

</label>


<textarea

rows={5}

{...register("description")}

className="
w-full
rounded-xl
border
p-3
"

/>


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

Save Category

</button>






</form>

);

}