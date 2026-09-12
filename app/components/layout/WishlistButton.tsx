"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/app/context/StoreContext";

export default function WishlistButton() {
  const { wishlistCount } = useStore();

  return (
    <Link
      href="/wishlist"
      className="relative flex items-center justify-center text-2xl text-gray-900 transition hover:text-[#C8A45D]"
      aria-label="Wishlist"
    >
      <Heart
        size={23}
        className={
          wishlistCount > 0
            ? "fill-[#C8A45D] text-[#C8A45D]"
            : ""
        }
      />

      {wishlistCount > 0 && (
        <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C8A45D] px-1 text-[10px] font-bold text-white">
          {wishlistCount}
        </span>
      )}
    </Link>
  );
}