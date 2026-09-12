import Image from "next/image";

export default function OurStory() {
  return (
    <section
      className="
      mt-24
      grid
      items-center
      gap-12
      lg:grid-cols-2
      "
    >

      {/* Content */}
      <div>

        <p
          className="
          text-sm
          font-semibold
          uppercase
          tracking-[0.3em]
          text-[#C8A45D]
          "
        >
          Our Journey
        </p>


        <h2
          className="
          mt-4
          text-4xl
          font-bold
          text-gray-900
          md:text-5xl
          "
        >
          Our Story
        </h2>


        <p
          className="
          mt-6
          leading-8
          text-gray-600
          "
        >
          Royal Zahra was created with a passion for bringing elegance,
          beauty, and luxury into everyday life. Our mission is to offer
          carefully selected fragrances, fashion essentials, accessories,
          and beauty products that represent timeless style.
        </p>


        <p
          className="
          mt-5
          leading-8
          text-gray-600
          "
        >
          We believe luxury is not only about appearance, but also about
          quality, trust, and the experience behind every purchase. Each
          collection is thoughtfully curated to help our customers express
          confidence and individuality.
        </p>


        <div
          className="
          mt-8
          h-1
          w-20
          rounded-full
          bg-[#C8A45D]
          "
        />

      </div>



      {/* Image */}
      <div
        className="
        relative
        h-[420px]
        overflow-hidden
        rounded-3xl
        shadow-xl
        "
      >

        <Image
          src="/images/about/story.jpg"
          alt="Royal Zahra luxury collection"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="
          object-cover
          "
        />

      </div>


    </section>
  );
}