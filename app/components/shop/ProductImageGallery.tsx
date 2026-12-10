"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";


interface ProductImage {
  id:string;
  imageUrl:string;
}


export default function ProductImageGallery({

images,
name,

}:{

images:ProductImage[];

name:string;

}){


const [active,setActive]=useState(0);

const [open,setOpen]=useState(false);

const [zoom,setZoom]=useState(1);



if(!images.length){

return (

<div className="relative h-[360px] overflow-hidden rounded-3xl bg-[#F6F1E7] sm:h-[450px]">
  <Image
    src="/images/gifts/gift-box-editorial.jpg"
    alt={`${name} gift presentation`}
    fill
    sizes="(max-width:768px) 100vw,50vw"
    className="object-cover"
  />

</div>

);

}



function previous(){

setActive((prev)=>
prev === 0
?
images.length-1
:
prev-1
);

}



function next(){

setActive((prev)=>
prev === images.length-1
?
0
:
prev+1
);

}



return (

<>

{/* Main Image */}

<div>


<div

className="
relative
h-[420px]
w-full
cursor-pointer
overflow-hidden
rounded-3xl
bg-[#F8F6F2]
"

onClick={()=>setOpen(true)}

>


<Image

src={images[active].imageUrl}

alt={name}

fill

sizes="(max-width:768px) 100vw,50vw"

className="
object-contain
transition
duration-300
hover:scale-105
"

/>


</div>





{/* Thumbnails */}

<div className="
mt-5
grid
grid-cols-4
gap-4
">


{
images.map((img,index)=>(


<button

key={img.id}

onClick={()=>setActive(index)}

className={`
relative
aspect-square
overflow-hidden
rounded-xl
border-2
${
active===index
?
"border-[#C8A45D]"
:
"border-transparent"
}
`}

>


<Image

src={img.imageUrl}

alt={name}

fill

sizes="120px"

className="object-cover"

/>


</button>


))

}



</div>


</div>









{/* FULL SCREEN VIEWER */}


{

open && (


<div

className="
fixed
inset-0
z-[100]
flex
items-center
justify-center
bg-black/90
"

>



{/* Close */}

<button

onClick={()=>setOpen(false)}

className="
absolute
right-6
top-6
rounded-full
bg-white
p-3
"

>

<X/>

</button>






{/* Previous */}

<button

onClick={previous}

className="
absolute
left-5
rounded-full
bg-white
p-3
"

>

<ChevronLeft/>

</button>







<div

className="
relative
h-[80vh]
w-[85vw]
"

>


<Image

src={images[active].imageUrl}

alt={name}

fill

style={{

transform:`scale(${zoom})`

}}

className="
object-contain
transition-transform
duration-300
"

/>


</div>







{/* Next */}

<button

onClick={next}

className="
absolute
right-5
rounded-full
bg-white
p-3
"

>

<ChevronRight/>

</button>






{/* Zoom Buttons */}


<div

className="
absolute
bottom-8
flex
gap-4
"

>


<button

onClick={()=>setZoom(z=>Math.min(z+0.3,3))}

className="
rounded-full
bg-white
p-3
"

>

<ZoomIn/>

</button>




<button

onClick={()=>setZoom(z=>Math.max(z-0.3,1))}

className="
rounded-full
bg-white
p-3
"

>

<ZoomOut/>

</button>


</div>




</div>


)

}


</>

);

}