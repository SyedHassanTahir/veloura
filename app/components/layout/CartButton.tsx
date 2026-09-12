"use client";

import Link from "next/link";
import { FaShoppingCart } from "react-icons/fa";
import { useStore } from "@/app/context/StoreContext";

export default function CartButton() {
  const { cartCount } = useStore();

  return (
    <Link
      href="/cart"
      className="relative text-3xl"
    >
      <FaShoppingCart />

      {cartCount > 0 && (
        <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-xs font-bold text-white">
          {cartCount}
        </span>
      )}
    </Link>
  );
}