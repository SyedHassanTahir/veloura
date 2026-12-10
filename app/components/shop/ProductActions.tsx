"use client";

import { useState } from "react";
import { ShoppingBag, Heart } from "lucide-react";
import { useStore } from "@/app/context/StoreContext";
import QuantitySelector from "./QuantitySelector";
import { toast } from "sonner";


interface Product {

  id: string;

  name: string;

  price: number;

  weight: number;

  stock: number;
  giftWrapAvailable: boolean;
  giftWrapPrice: number;
  giftPackaging: string | null;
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
  const [quantity, setQuantity] = useState(1);
  const [giftWrapped, setGiftWrapped] = useState(false);
  const [recipientName, setRecipientName] = useState("");
  const [recipientMessage, setRecipientMessage] = useState("");



  const isWishlisted =
    wishlist.includes(product.id);



  function handleCart(){


    addToCart({

      id: product.id,

      name: product.name,

      price: product.price,

      weight: product.weight,
      image:
        product.images[0]?.imageUrl || "/images/gifts/gift-box-editorial.jpg",
      quantity,
      giftWrapAvailable: product.giftWrapAvailable,
      giftWrapPrice: product.giftWrapPrice,
      giftPackaging: product.giftPackaging,
      giftWrapped,
      recipientName: giftWrapped ? recipientName.trim() : "",
      recipientMessage: giftWrapped ? recipientMessage.trim() : "",

    });

    toast.success(`${product.name} added to your gift bag`);

  }



  function handleWishlist(){


    toggleWishlist(product.id);


  }



  return (

    <div className="mt-8 space-y-5">
      {product.giftPackaging && (
        <p className="rounded-2xl bg-[#FAF7F2] px-4 py-3 text-sm text-[#625d53]">
          Packaging: {product.giftPackaging}
        </p>
      )}

      {product.giftWrapAvailable && (
        <div className="space-y-3 rounded-2xl border border-[#e7e1d5] p-4">
          <label className="flex items-start gap-3 text-sm font-medium text-[#292722]">
            <input
              type="checkbox"
              checked={giftWrapped}
              onChange={(event) => setGiftWrapped(event.target.checked)}
              className="mt-1 accent-[#9b7c2d]"
            />
            <span>
              Add gift wrapping
              <span className="mt-1 block text-[#70695c]">
                PKR {product.giftWrapPrice.toLocaleString()}
              </span>
            </span>
          </label>

          {giftWrapped && (
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                value={recipientName}
                onChange={(event) => setRecipientName(event.target.value)}
                maxLength={80}
                placeholder="Recipient name (optional)"
                aria-label="Gift recipient name"
                className="rounded-xl border border-[#e7e1d5] px-4 py-3 text-sm"
              />
              <textarea
                value={recipientMessage}
                onChange={(event) => setRecipientMessage(event.target.value)}
                maxLength={400}
                placeholder="Gift message (optional)"
                aria-label="Gift message"
                rows={2}
                className="rounded-xl border border-[#e7e1d5] px-4 py-3 text-sm sm:col-span-2"
              />
            </div>
          )}
        </div>
      )}

      {product.stock > 0 ? (
        <div className="flex flex-wrap items-center justify-between gap-4">
          <QuantitySelector
            quantity={quantity}
            max={product.stock}
            onChange={setQuantity}
          />
          <p className="text-sm text-[#70695c]">
            {product.stock} available
          </p>
        </div>
      ) : (
        <p className="text-sm font-medium text-red-700">Currently unavailable</p>
      )}

      <div className="flex gap-3">
      <button

      type="button"
      onClick={handleCart}
      disabled={product.stock < 1}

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
      disabled:cursor-not-allowed
      disabled:opacity-50
      "

      >

        <ShoppingBag size={20}/>

        Add To Cart

      </button>





      <button

      onClick={handleWishlist}
      type="button"
      aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}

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
    </div>

  );

}