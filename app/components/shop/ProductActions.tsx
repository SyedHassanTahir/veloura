"use client";

import { ShoppingBag, Heart } from "lucide-react";
import { useStore } from "@/app/context/StoreContext";


interface Product {

  id: string;

  name: string;

  price: number;

  images:{
    imageUrl:string;
  }[];

}


export default function ProductActions({
  product,
}:{
  product: Product;
}) {


  const {
    addToCart,
    wishlist,
    toggleWishlist,
  } = useStore();



  const isWishlisted =
    wishlist.includes(product.id as any);



  function handleCart(){


    addToCart({

      id: product.id as any,

      name: product.name,

      price: product.price,

      image: product.images[0]?.imageUrl || "",

      quantity:1,

    });


  }



  function handleWishlist(){


    toggleWishlist(product.id as any);


  }



  return (

    <div className="mt-8 flex gap-4">


      <button

      onClick={handleCart}

      className="
      flex-1
      rounded-full
      bg-black
      px-8
      py-3
      text-white
      flex
      items-center
      justify-center
      gap-2
      hover:bg-[#C8A45D]
      transition
      "

      >

        <ShoppingBag size={20}/>

        Add To Cart

      </button>





      <button

      onClick={handleWishlist}

      className={`
      h-12
      w-12
      rounded-full
      border
      flex
      items-center
      justify-center

      ${
        isWishlisted
        ?
        "bg-[#C8A45D] text-white"
        :
        "text-gray-700"
      }

      `}

      >

        <Heart size={20}/>

      </button>



    </div>

  );

}