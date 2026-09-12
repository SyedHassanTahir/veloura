"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Star } from "lucide-react";

type ProductCardProps = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  rating: number;
  isNew?: boolean;
  sale?: number;
};

export default function ProductCard({
  id,
  name,
  category,
  price,
  image,
  rating,
  isNew = false,
  sale = 0,
}: ProductCardProps) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">

      {/* Image Section */}
      <div className="relative aspect-square overflow-hidden bg-[#f7f3ef]">

        {/* Badge */}
        <div className="absolute left-4 top-4 z-20 flex gap-2">

          {isNew && (
            <span className="rounded-full bg-black px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
              New
            </span>
          )}

          {sale > 0 && (
            <span className="rounded-full bg-red-600 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
              -{sale}%
            </span>
          )}

        </div>

        {/* Wishlist */}
        <button
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow transition-all duration-300 hover:scale-110 hover:bg-white"
        >
          <Heart
            size={18}
            className="transition-colors duration-300 hover:fill-red-500 hover:text-red-500"
          />
        </button>

        {/* Product Image */}
        <Link href={`/products/${id}`}>
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </Link>

      </div>

      {/* Content */}
      <div className="space-y-4 p-6">

        {/* Category */}
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-400">
          {category}
        </p>

        {/* Product Name */}
        <Link href={`/products/${id}`}>
          <h3 className="text-xl font-semibold text-gray-900 transition-colors duration-300 group-hover:text-black">
            {name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1">

          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              size={16}
              className={
                index < rating
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-gray-300"
              }
            />
          ))}

        </div>

        {/* Price */}
        <div className="flex items-center gap-3">

          <span className="text-2xl font-bold text-gray-900">
            Rs. {price.toLocaleString()}
          </span>

          {sale > 0 && (
            <span className="text-base text-gray-400 line-through">
              Rs.{" "}
              {Math.round(price / (1 - sale / 100)).toLocaleString()}
            </span>
          )}

        </div>

        {/* Button */}
        <button
          className="flex w-full items-center justify-center gap-2 rounded-full bg-black px-6 py-4 text-lg font-semibold text-white transition-all duration-300 hover:bg-gray-800"
        >
          <ShoppingBag size={20} />
          Add to Cart
        </button>

      </div>
    </div>
  );
}