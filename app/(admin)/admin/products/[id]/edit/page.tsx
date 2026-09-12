import { prisma } from "@/lib/prisma";
import ProductForm from "@/app/components/admin/products/ProductForm";
import { notFound } from "next/navigation";


export default async function EditProductPage({

  params,

}:{

  params: Promise<{
    id:string;
  }>;

}) {


  const { id } = await params;



  const product = await prisma.product.findUnique({

    where:{
      id,
    },


    include:{

      images:true,

    },

  });



  if(!product){

    notFound();

  }
  console.log("PRODUCT:", product);


  return (

    <div className="space-y-8">


      <div>

        <h1 className="text-3xl font-bold">

          Edit Product

        </h1>


        <p className="mt-2 text-gray-500">

          Update product details.

        </p>


      </div>



      <ProductForm

        product={product}

      />


    </div>

  );

}