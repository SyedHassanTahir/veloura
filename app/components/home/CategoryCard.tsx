import Image from "next/image";
import Link from "next/link";


interface CategoryCardProps {

category:{
id:string;
name:string;
slug:string;
image:string|null;
description:string|null;
};

}



export default function CategoryCard({

category,

}:CategoryCardProps){


return (

<Link

href={`/categories/${category.slug}`}

className="
group
overflow-hidden
rounded-3xl
bg-white
shadow-sm
transition
hover:-translate-y-2
hover:shadow-xl
"


>


<div className="relative h-72">


<Image

src={category.image || "/images/no-category.png"}

alt={category.name}

fill

className="
object-cover
transition
duration-500
group-hover:scale-110
"

/>


<div className="
absolute
inset-0
bg-black/40
"/>



<div className="
absolute
bottom-0
p-6
!text-white
">


<h3 className="text-3xl font-bold">

{category.name}

</h3>



<p className="mt-2 text-sm">

{category.description}

</p>


</div>


</div>


</Link>


);


}