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
          Royal Zahra was created around a simple belief: the most meaningful
          gifts are chosen with care. We bring together gift boxes, hampers and
          thoughtful keepsakes to help make life’s important moments feel even
          more personal.
        </p>


        <p
          className="
          mt-5
          leading-8
          text-gray-600
          "
        >
          We believe a memorable gift is about more than what is inside. It is
          the anticipation, the beautiful presentation and the feeling of
          knowing someone thought of you.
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
          src="/images/gifts/gift-box-editorial.jpg"
          alt="Black gift boxes tied with satin ribbon"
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