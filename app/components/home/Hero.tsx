"use client";

import Image from "next/image";
import Link from "next/link";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700", "800"],
});

export default function Hero() {
  return (
    <section className="relative min-h-[90svh] md:h-screen overflow-hidden">
      {/* Background Image */}
      {/* Desktop Hero Image */}
      <Image
        src="/images/hero/hero-banner2.jpg"
        alt="Royal Zahra Luxury Hero"
        fill
        priority
        className="hidden md:block object-cover"
      />

      {/* Mobile Hero Image */}
      <Image
        src="/images/hero/hero-mobile1.jpg"
        alt="Royal Zahra Luxury Hero"
        fill
        priority
        className="block md:hidden object-cover object-center"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/35" />

      {/* Content */}
      <div className="relative z-10 flex h-full items-start md:items-center pt-24 md:pt-0">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
          <div className="max-w-2xl">
            {/* Badge */}
            <div className="mb-10 md:mb-6 inline-flex rounded-full border border-white/40 bg-white/10 px-5 py-3 backdrop-blur-md md:px-6 md:py-2">
              <span className="text-xs sm:text-sm md:text-xs font-semibold uppercase tracking-[0.30em] text-white">
                Luxury Meets Everyday Elegance
              </span>
            </div>

            {/* Heading */}
            {/* Heading */}
            <h1
              className={`${playfair.className} text-[2.65rem] sm:text-5xl md:text-7xl font-bold leading-tight text-white mb-8 md:mb-0`}
            >
              Discover
              <br />
              Timeless Luxury
            </h1>

            {/* Paragraph */}
            <p className="mt-2 max-w-xl text-lg leading-8 text-gray-200 md:text-lg md:leading-9">
              Premium perfumes, elegant fashion, beauty essentials and
              carefully selected accessories curated for your lifestyle.
            </p>

            {/* Buttons */}
            <div className="mt-12 md:mt-8 flex flex-col gap-3 md:gap-3   sm:flex-row sm:gap-4">
              <Link
                href="/shop"
                className="rounded-full border-2 border-white bg-white/10 px-8 py-4 text-center text-lg md:text-lg lg:text-lg sm:px-9 sm:py-4 sm:text-lg font-semibold text-white backdrop-blur-md transition duration-300 hover:bg-white hover:text-black"
              >
                Shop Now
              </Link>

              <Link
                href="/categories"
                className="rounded-full border-2 border-white bg-white/10 px-8 py-4 text-center text-lg md:text-lg lg:text-lg sm:px-9 sm:py-4 sm:text-lg font-semibold text-white backdrop-blur-md transition duration-300 hover:bg-white hover:text-black"
              >
                View Categories
              </Link>
            </div>
          </div>
        </div>
      </div>
            {/* Scroll Indicator */}
      <div
        className="
        absolute
        bottom-5
        md:bottom-8
        left-1/2
        z-20
        -translate-x-1/2
        flex
        flex-col
        items-center
        "
      >
        <span
          className="
          mb-2
          text-[10px]
          uppercase
          tracking-[0.35em]
          text-white/80
          "
        >
          Scroll
        </span>

        <div
          className="
          flex
          h-10
          w-6
          justify-center
          rounded-full
          border
          border-white/50
          "
        >
          <div
            className="
            mt-2
            h-2.5
            w-1
            animate-bounce
            rounded-full
            bg-[#D4AF37]
            "
          />
        </div>
      </div>
    </section>
  );
}