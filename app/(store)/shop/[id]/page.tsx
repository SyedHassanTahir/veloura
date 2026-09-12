import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { notFound } from "next/navigation";
import ProductImageGallery from "@/app/components/shop/ProductImageGallery";
import ProductActions from "@/app/components/shop/ProductActions";
import ProductCard from "@/app/components/shop/ProductCard";
import { prisma } from "@/lib/prisma";


interface PageProps {
  params: Promise<{
    id: string;
  }>;
}



export default async function ProductDetailsPage({

  params,

}:PageProps){



const { id: slug } = await params;

const product = await prisma.product.findUnique({
  where: {
    slug,
  },
  include: {
    category: true,
    images: true,
  },
});





  if(!product){

    notFound();

  }






  const relatedProducts = await prisma.product.findMany({

    where:{

      isActive:true,

      categoryId:product.categoryId,


      NOT:{

        id:product.id,

      },

    },


    take:4,


    include:{

      category:true,

      images:true,

    },

  });







  return (

    <main className="mx-auto max-w-7xl px-6 pt-28 pb-12">



      {/* Breadcrumb */}

      <div className="mb-8 text-sm text-gray-500">


        <Link
          href="/"
          className="transition hover:text-[#C8A45D]"
        >
          Home
        </Link>


        <span className="mx-2">
          /
        </span>



        <Link
          href="/shop"
          className="transition hover:text-[#C8A45D]"
        >
          Shop
        </Link>



        <span className="mx-2">
          /
        </span>



        <span className="font-medium text-black">
          {product.name}
        </span>


      </div>







      {/* Product Section */}


     <section className="grid items-start gap-12 lg:grid-cols-2">





        {/* Images */}


       {/* Images */}

<ProductImageGallery

images={product.images}

name={product.name}

/>
        {/* Information */}


        <div className="flex flex-col">



          <p className="
          text-sm
          font-medium
          uppercase
          tracking-[0.2em]
          text-[#C8A45D]
          ">

            {product.category.name}

          </p>





          <h1 className="
          mt-3
          text-4xl
          font-bold
          text-gray-900
          sm:text-5xl
          ">

            {product.name}

          </h1>







          {/* Rating */}


          <div className="mt-5 flex items-center gap-2">


            <div className="flex">


              {
                Array.from({
                  length:5
                }).map((_,index)=>(


                  <Star

                    key={index}

                    size={18}

                    className={
                      index < product.rating

                      ?

                      "fill-yellow-400 text-yellow-400"

                      :

                      "text-gray-300"
                    }

                  />


                ))
              }


            </div>



            <span className="ml-3 text-gray-500">

              Customer Rating

            </span>


          </div>









          {/* Price */}


          <p className="
          mt-8
          text-4xl
          font-bold
          text-[#C8A45D]
          ">


            PKR {product.price.toLocaleString()}


          </p>





          {
            product.comparePrice && (


              <p className="
              mt-2
              text-gray-400
              line-through
              ">

                PKR {product.comparePrice.toLocaleString()}

              </p>


            )
          }








          {/* Description */}


          <p className="
          mt-8
          leading-8
          text-gray-600
          ">

            {product.shortDescription}


          </p>






          <ProductActions

            product={product}

          />




        </div>



      </section>









      {/* Full Description */}


      <section className="
      mt-24
      border-t
      border-gray-200
      pt-12
      ">


        <h2 className="
        text-3xl
        font-bold
        text-gray-900
        ">

          Product Description

        </h2>




        <p className="
        mt-6
        max-w-4xl
        leading-8
        text-gray-600
        ">

          {product.description}

        </p>



      </section>









      {/* Related Products */}


      {
        relatedProducts.length > 0 && (


          <section className="
          mt-24
          border-t
          border-gray-200
          pt-12
          ">


            <div className="mb-10">


              <p className="
              text-sm
              font-medium
              uppercase
              tracking-[0.2em]
              text-[#C8A45D]
              ">

                You may also like

              </p>




              <h2 className="
              mt-2
              text-3xl
              font-bold
              text-gray-900
              ">

                Related Products

              </h2>


            </div>





            <div className="
            grid
            grid-cols-1
            gap-6
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
            ">


              {
                relatedProducts.map((item)=>(


                  <ProductCard

                    key={item.id}

                    product={item}

                  />


                ))
              }


            </div>



          </section>


        )
      }



    </main>

  );

}