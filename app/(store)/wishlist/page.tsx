"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  ShoppingCart,
  Trash2,
} from "lucide-react";

import { useStore } from "@/app/context/StoreContext";
import { useEffect, useState } from "react";


interface Product {

  id: string;

  name: string;

  slug: string;

  price: number;

  weight: number;

  giftType: string;

  category: {
    name: string;
  } | null;

  images: {
    imageUrl: string;
  }[];

}



export default function WishlistPage() {


  const {
    wishlist,
    toggleWishlist,
    addToCart,
  } = useStore();



  const [products,setProducts] = useState<Product[]>([]);

  const [loading,setLoading] = useState(true);





  useEffect(()=>{


    async function fetchProducts(){


      try{


        const res = await fetch("/api/products");


        const data = await res.json();



        if(Array.isArray(data)){

          setProducts(data);

        }


      }
      catch(error){

        console.log(error);

      }
      finally{

        setLoading(false);

      }


    }



    fetchProducts();



  },[]);







  const wishlistProducts = products.filter((product)=>

    wishlist.includes(product.id)

  );







  function handleAddToCart(product:Product){


    addToCart({

      id:product.id,

      name:product.name,

      price:product.price,

      weight:product.weight,

      image:
      product.images?.[0]?.imageUrl ||
      "/images/gifts/gift-box-editorial.jpg",

      quantity:1,

    });


  }







  if(loading){

    return(

      <div className="
      min-h-[70vh]
      flex
      items-center
      justify-center
      text-gray-500
      ">

        Loading wishlist...

      </div>

    );

  }







  if(wishlistProducts.length===0){


    return (

      <main className="
      flex
      min-h-[70vh]
      items-center
      justify-center
      px-6
      ">


        <div className="
        text-center
        ">


          <div className="
          mx-auto
          flex
          h-20
          w-20
          items-center
          justify-center
          rounded-full
          bg-[#F8F6F2]
          ">

            <Heart
              size={35}
              className="text-[#C8A45D]"
            />

          </div>




          <h1 className="
          mt-6
          text-4xl
          font-bold
          text-gray-900
          ">

            Your Wishlist

          </h1>



          <p className="
          mt-3
          text-gray-500
          ">

            You haven&apos;t added anything yet.

          </p>




          <Link

          href="/shop"

          className="
          mt-8
          inline-flex
          rounded-full
          bg-[#C8A45D]
          px-8
          py-3
          font-semibold
          text-black
          transition
          hover:bg-black
          hover:!text-[#C8A45D]
          "

          >

            Explore Products

          </Link>



        </div>


      </main>

    );

  }







  return (

    <main className="
    mx-auto
    max-w-7xl
    px-6
    py-16
    ">


      <div className="mb-10">


        <p className="
        text-sm
        uppercase
        tracking-[0.25em]
        text-[#C8A45D]
        ">

          Saved For You

        </p>



        <h1 className="
        mt-2
        text-4xl
        font-bold
        text-gray-900
        ">

          My Wishlist

        </h1>



        <p className="
        mt-3
        text-gray-500
        ">

          {wishlistProducts.length} products saved

        </p>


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
        wishlistProducts.map((product)=>(


          <div

          key={product.id}

          className="
          group
          overflow-hidden
          rounded-3xl
          border
          bg-white
          shadow-sm
          transition
          hover:-translate-y-1
          hover:shadow-xl
          "

          >




          <Link href={`/shop/${product.slug}`}>



          <div className="
          relative
          aspect-square
          bg-[#F8F6F2]
          ">


          <Image

          src={
            product.images?.[0]?.imageUrl ||
            "/images/gifts/gift-box-editorial.jpg"
          }

          alt={product.name}

          fill

          sizes="
          (max-width:640px)100vw,
          (max-width:1024px)50vw,
          25vw
          "

          className="
          object-cover
          transition
          duration-500
          group-hover:scale-105
          "

          />


          </div>



          </Link>






          <div className="p-5">



          <p className="
          text-xs
          uppercase
          tracking-widest
          text-gray-400
          ">

            {product.giftType || product.category?.name || "Gift"}

          </p>





          <Link href={`/shop/${product.id}`}>

          <h2 className="
          mt-2
          text-lg
          font-semibold
          text-gray-900
          hover:text-[#C8A45D]
          ">

            {product.name}

          </h2>

          </Link>





          <p className="
          mt-3
          text-xl
          font-bold
          text-[#C8A45D]
          ">

            PKR {product.price.toLocaleString()}

          </p>






          <div className="
          mt-5
          flex
          gap-2
          ">


          <button

          onClick={()=>handleAddToCart(product)}

          className="
          flex-1
          rounded-full
          bg-black
          py-3
          text-sm
          font-semibold
          text-white
          transition
          hover:bg-[#C8A45D]
          hover:text-black
          "

          >

            <span className="
            flex
            items-center
            justify-center
            gap-2
            ">

            <ShoppingCart size={17}/>

            Add Cart

            </span>


          </button>






          <button

          onClick={()=>toggleWishlist(product.id)}

          className="
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-full
          border
          text-gray-600
          transition
          hover:border-red-400
          hover:text-red-500
          "

          >

            <Trash2 size={17}/>


          </button>




          </div>



          </div>





          </div>



        ))

      }



      </div>





    </main>

  );

}