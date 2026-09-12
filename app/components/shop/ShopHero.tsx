"use client";

import Image from "next/image";
import Link from "next/link";

export default function ShopHero() {
  return (
    <section
      className="
      relative
      overflow-hidden
      min-h-[calc(100vh-80px)]
      md:h-[620px]
      bg-[#120d09]
      "
    >

      {/* Desktop Background */}
      <Image
        src="/images/banner/luxury-banner.jpg"
        alt="Royal Zahra Luxury Collection"
        fill
        priority
        sizes="100vw"
        className="
        hidden
        object-cover
        object-center
        md:block
        "
      />


      {/* Mobile Background */}
      <Image
        src="/images/banner/luxury-banner-mobile.jpg"
        alt="Royal Zahra Luxury Collection"
        fill
        priority
        sizes="100vw"
        className="
        block
        object-cover
        object-center
        md:hidden
        "
      />



      {/* Overlay */}
      <div
        className="
        absolute
        inset-0
        bg-gradient-to-r
        from-black/35
        via-black/15
        to-transparent
        "
      />

      <div
        className="
        absolute
        inset-0
        bg-gradient-to-t
        from-black/40
        via-transparent
        to-transparent
        "
      />



      {/* Content */}

      <div
  className="
  relative
  z-10
  flex
  min-h-[calc(100vh-80px)]
  items-start
  pt-[140px]
  md:h-full
  md:items-center
  md:pt-20
  "
>

        <div
          className="
          mx-auto
          w-full
          max-w-7xl
          px-6
          lg:px-8
          "
        >

          <div className="max-w-3xl md:-translate-y-6 lg:-translate-y-6">


            {/* Badge */}
<span
  className="
  inline-flex
  rounded-full
  border
  border-[#D4AF37]
  bg-[#D4AF37]/25
  px-5
  py-2
  text-[10px]
  font-semibold
  uppercase
  tracking-[0.4em]
  text-[#F5C85B]
  backdrop-blur-md
  shadow-lg
  shadow-black/20
  "
>
  Luxury Collection
</span>



            {/* Heading */}

            <h1
              className="
              mt-5
              text-4xl
              font-bold
              leading-tight
              text-white
              drop-shadow-lg
              sm:text-3xl
              md:text-4xl
              lg:text-5xl
              "
            >
              Discover The
              <br />
              Finest Luxury
            </h1>


<div
  className="
  mt-5
  h-1
  w-24
  rounded-full
  bg-[#D4AF37]
  shadow-lg
  shadow-black/40
  "
/>



            <p
  className="
  mt-5
  max-w-xl
  text-sm
  leading-7
  text-white
  drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]
  md:text-base
  "
>
  Experience Royal Zahra's exclusive collection of premium
  perfumes, Arabic attars, elegant jewelry, luxury handbags,
  makeup essentials and body sprays crafted for timeless beauty.
</p>



            {/* Buttons */}

            <div
              className="
              mt-8
              flex
              flex-wrap
              gap-4
              "
            >

              <Link
                href="/shop"
                className="
                rounded-full
                bg-[#D4AF37]
                px-8
                py-3.5
                text-sm
                font-semibold
                text-black
                shadow-lg
                transition
                hover:bg-[#f0c75e]
                "
              >
                Shop Now
              </Link>



              <Link
                href="/collections"
                className="
                rounded-full
                border
                border-white/70
                bg-black/20
                px-8
                py-3.5
                text-sm
                font-semibold
                !text-white
                backdrop-blur-md
                transition
                hover:bg-white
                hover:!text-black
                "
              >
                Explore Collections
              </Link>

            </div>



            {/* Features */}

           <div
  className="
  mt-10
  grid
  max-w-md
  grid-cols-3
  gap-6
  rounded-2xl
  bg-black/20
  p-4
  backdrop-blur-[2px]
  md:bg-transparent
  md:p-0
  "
>

  <div>
    <p
      className="
      text-2xl
      font-bold
      text-[#D4AF37]
      drop-shadow-lg
      "
    >
      100+
    </p>

    <p
      className="
      text-xs
      text-white
      drop-shadow-md
      "
    >
      Products
    </p>
  </div>



  <div>
    <p
      className="
      text-2xl
      font-bold
      text-[#D4AF37]
      drop-shadow-lg
      "
    >
      100%
    </p>

    <p
      className="
      text-xs
      text-white
      drop-shadow-md
      "
    >
      Original
    </p>
  </div>



  <div>
    <p
      className="
      text-2xl
      font-bold
      text-[#D4AF37]
      drop-shadow-lg
      "
    >
      24/7
    </p>

    <p
      className="
      text-xs
      text-white
      drop-shadow-md
      "
    >
      Support
    </p>
  </div>

</div>

          </div>

        </div>

      </div>



      {/* Scroll Indicator */}

     <div
  className="
  absolute
  bottom-8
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
          text-[10px]
          uppercase
          tracking-[0.4em]
          text-white/70
          "
        >
          Scroll
        </span>


        <div
          className="
          mt-3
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