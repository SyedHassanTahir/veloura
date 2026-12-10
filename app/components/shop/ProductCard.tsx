"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { useStore } from "@/app/context/StoreContext";

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  weight: number;
  comparePrice: number | null;
  rating: number;
  shortDescription: string | null;
  giftType: string | null;
  giftWrapAvailable?: boolean;
  giftWrapPrice?: number;
  giftPackaging?: string | null;
  isTrending?: boolean;
  isBestSeller?: boolean;

  category: {
    name: string;
  } | null;

  images: {
    imageUrl: string;
  }[];
}

export default function ProductCard({
  product,
}: {
  product: Product;
}) {
  const {
    addToCart,
    wishlist,
    toggleWishlist,
  } = useStore();

  const isWishlisted = wishlist.includes(product.id);

  const image =
    product.images.length > 0
      ? product.images[0].imageUrl
      : "/images/gifts/gift-box-editorial.jpg";

  const badge =
    product.comparePrice &&
    product.comparePrice > product.price
      ? "Sale"
      : product.isBestSeller
        ? "Bestseller"
        : product.isTrending
          ? "Trending"
          : "";

  const handleWishlist = (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.preventDefault();
    e.stopPropagation();

    toggleWishlist(product.id);
  };

  const handleAddToCart = (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.preventDefault();
    e.stopPropagation();

    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      weight: product.weight,
      image,
      quantity: 1,
      giftWrapAvailable: product.giftWrapAvailable,
      giftWrapPrice: product.giftWrapPrice,
      giftPackaging: product.giftPackaging,
    });
  };

  return (
    <div
      className="
      group
      flex
      h-full
      flex-col
      overflow-hidden
      rounded-3xl
      bg-white
      shadow-sm
      transition-all
      duration-300
      hover:-translate-y-2
      hover:shadow-2xl
      "
    >
      {/* Product Image */}
      <Link href={`/shop/${product.slug}`}>
        <div className="relative aspect-square overflow-hidden bg-[#F8F6F2]">
          <Image
            src={image}
            alt={product.name}
            fill
            sizes="(max-width:640px) 100vw, (max-width:1200px) 50vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />

          {badge && (
            <span className="absolute left-4 top-4 rounded-full bg-[#C8A45D] px-3 py-1 text-xs font-semibold text-[#171510]">
              {badge}
            </span>
          )}
        </div>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">

        <Link href={`/shop/${product.slug}`}>
          <h3 className="min-h-[56px] text-lg font-semibold text-gray-900 transition hover:text-[#9b7c2d]">
            {product.name}
          </h3>
        </Link>

        <p className="mt-2 text-sm text-gray-500">
          {product.giftType || product.category?.name || "Gift"}
        </p>

        {/* Rating */}
        <div className="mt-3 flex">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              size={16}
              className={
                index < product.rating
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-gray-300"
              }
            />
          ))}
        </div>

        {/* Price */}
        <div className="mt-3 flex items-center gap-2">
          <p className="text-xl font-bold text-[#9b7c2d]">
            PKR {product.price.toLocaleString()}
          </p>

          {product.comparePrice && (
            <p className="text-sm text-gray-400 line-through">
              PKR {product.comparePrice.toLocaleString()}
            </p>
          )}
        </div>

        {/* Push buttons to bottom */}
        <div className="flex-1" />

        {/* Actions */}
        <div className="mt-5 flex gap-2">
          <button
            type="button"
            onClick={handleAddToCart}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#171714] px-5 py-3 text-white transition hover:bg-[#C8A45D] hover:text-[#171510]"
          >
            <ShoppingBag size={18} />
            Add to Cart
          </button>

          <button
            type="button"
            onClick={handleWishlist}
            aria-label={
              isWishlisted
                ? "Remove from wishlist"
                : "Add to wishlist"
            }
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition ${
              isWishlisted
                ? "border-[#C8A45D] bg-[#C8A45D] text-[#171510]"
                : "border-gray-300 bg-white text-gray-700 hover:border-[#C8A45D] hover:text-[#9b7c2d]"
            }`}
          >
            <Heart
              size={18}
              className={isWishlisted ? "fill-current" : ""}
            />
          </button>
        </div>

      </div>
    </div>
  );
}