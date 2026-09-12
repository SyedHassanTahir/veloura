import Link from "next/link";
import { ArrowRight } from "lucide-react";

import ProductCard from "./ProductCard";
import { products } from "@/app/data/product";

export default function NewArrivals() {
  return (
    <section className="py-24">

      <div className="mx-auto max-w-7xl px-6">

        {/* Header */}

        <div className="mb-14 flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-gray-500">
              NEW ARRIVALS
            </p>

            <h2 className="mt-3 text-4xl font-bold text-gray-900 md:text-5xl">
              Fresh Luxury Picks
            </h2>

            <p className="mt-4 max-w-2xl text-lg text-gray-500">
              Discover our newest premium arrivals carefully selected for
              elegance, style and everyday luxury.
            </p>

          </div>

          <Link
            href="/shop"
            className="group inline-flex items-center gap-2 text-lg font-semibold text-black transition-all duration-300 hover:gap-4"
          >
            View All Products

            <ArrowRight
              size={20}
              className="transition-transform duration-300 group-hover:translate-x-2"
            />

          </Link>

        </div>

        {/* Products */}

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {products.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
            />
          ))}

        </div>

      </div>

    </section>
  );
}