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

const product = await prisma.product.findFirst({
  where: {
    slug,
    isActive: true,
    giftType: { not: null },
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

      giftType:product.giftType,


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
          className="transition hover:text-[#9b7c2d]"
        >
          Home
        </Link>


        <span className="mx-2">
          /
        </span>



        <Link
          href="/shop"
          className="transition hover:text-[#9b7c2d]"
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


        <div className="flex flex-col rounded-3xl border border-[#e7e1d5] bg-white p-6 shadow-sm sm:p-8 lg:sticky lg:top-24">



          <p className="
          text-sm
          font-medium
          uppercase
          tracking-[0.2em]
          text-[#9b7c2d]
          ">

            {product.giftType || product.category?.name || "Gift"}

          </p>





          <h1 className="
          mt-3
          font-serif
          text-4xl
          font-medium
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
          text-[#9b7c2d]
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

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[#eee8dc] py-4 text-sm text-[#625d53]">
            <span>Weight: {product.weight.toLocaleString()} kg</span>
            {product.isTrending && <span>Trending</span>}
            {product.isBestSeller && <span>Best seller</span>}
            <span>
              {product.stock > 0
                ? `${product.stock} available`
                : "Currently unavailable"}
            </span>
          </div>

          <p className="mt-4 text-sm leading-6 text-[#70695c]">
            Delivery cost is calculated at checkout using your city and the
            combined weight of your gifts.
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



      <section className="mt-16 grid gap-6 border-t border-[#e7e1d5] pt-10 md:grid-cols-2">
        <div>
          <h2 className="text-xl font-semibold text-[#171714]">Delivery information</h2>
          <p className="mt-3 leading-7 text-[#625d53]">
            Shipping is calculated automatically at checkout using your city
            and the combined weight of your gifts.
          </p>
        </div>
        <div id="reviews">
          <h2 className="text-xl font-semibold text-[#171714]">Customer reviews</h2>
          <div className="mt-3 flex items-center gap-2 text-sm text-[#70695c]">
            <Star size={16} className="fill-[#C8A45D] text-[#C8A45D]" />
            <span>{product.rating.toFixed(1)} customer rating</span>
          </div>
          <p className="mt-2 text-sm leading-6 text-[#70695c]">
            Customer reviews are coming soon. We welcome feedback after every
            order.
          </p>
        </div>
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