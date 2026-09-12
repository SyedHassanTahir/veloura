"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useStore } from "@/app/context/StoreContext";


interface ProductCardProps {

  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    comparePrice: number | null;
    rating: number;

    category: {
      name: string;
    };

    images: {
      imageUrl: string;
    }[];
  };

}



export default function ProductCard({
  product,
}: ProductCardProps) {


  const {
    addToCart,
    wishlist,
    toggleWishlist,
  } = useStore();



  const isWishlisted = wishlist.includes(product.id);



  const image =
    product.images.length > 0
      ? product.images[0].imageUrl
      : "/images/no-image.png";





  const handleWishlist = (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {

    e.preventDefault();
    e.stopPropagation();

    toggleWishlist(product.id);

  };






  const handleCart = (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {

    e.preventDefault();
    e.stopPropagation();


    addToCart({

      id: product.id,

      name: product.name,

      price: product.price,

      image,

      quantity: 1,

    });


  };







  return (

    <div
      className="
      group
      overflow-hidden
      rounded-[28px]
      border
      border-gray-200
      bg-white
      shadow-sm
      transition
      duration-500
      hover:-translate-y-2
      hover:shadow-2xl
      "
    >


      {/* IMAGE */}

      <Link href={`/shop/${product.slug}`}>

        <div
          className="
          relative
          h-60
          overflow-hidden
          bg-gray-100
          "
        >

          <Image

            src={image}

            alt={product.name}

            fill

            sizes="(max-width:640px)100vw,25vw"

            className="
            object-cover
            transition
            duration-500
            group-hover:scale-105
            "

          />



          <button

            type="button"

            onClick={handleWishlist}

            className={`
            absolute
            right-4
            top-4
            z-10
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            shadow-md
            transition
            ${
              isWishlisted
                ? "bg-[#C8A45D] text-white"
                : "bg-white text-gray-700 hover:bg-[#C8A45D] hover:text-white"
            }
            `}

          >

            <Heart

              size={18}

              className={
                isWishlisted ? "fill-current" : undefined
              }

            />


          </button>


        </div>

      </Link>





      {/* CONTENT */}


      <div className="p-5">



        <p
          className="
          text-xs
          uppercase
          tracking-[0.25em]
          text-gray-400
          "
        >

          {product.category.name}

        </p>





        <Link href={`/shop/${product.slug}`}>

          <h3
            className="
            mt-2
            text-xl
            font-semibold
            text-gray-900
            hover:text-[#C8A45D]
            "
          >

            {product.name}

          </h3>


        </Link>







        {/* Rating */}

        <div className="mt-3 flex">

          {
            Array.from({
              length:5
            }).map((_,index)=>(


              <Star

                key={index}

                size={15}

                className={
                  index < product.rating
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                }

              />


            ))
          }


        </div>







        {/* PRICE */}


        <div className="mt-5 flex items-center gap-3">


          <span
            className="
            text-2xl
            font-bold
            text-gray-900
            "
          >

            PKR {product.price.toLocaleString()}

          </span>




          {
            product.comparePrice && (

              <span
                className="
                text-gray-400
                line-through
                "
              >

                PKR {product.comparePrice.toLocaleString()}

              </span>

            )
          }


        </div>







        {/* CART BUTTON */}


        <button

          type="button"

          onClick={handleCart}

          className="
          mt-6
          flex
          w-full
          items-center
          justify-center
          gap-2
          rounded-full
          bg-black
          py-3
          font-semibold
          text-white
          transition
          hover:bg-[#C8A45D]
          "

        >

          <ShoppingCart size={18}/>

          Add to Cart


        </button>



      </div>


    </div>


  );


}