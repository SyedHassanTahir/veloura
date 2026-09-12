export default function AboutHero() {
  return (
    <section
      className="
      relative
      overflow-hidden
      rounded-3xl
      bg-gradient-to-r
      from-black
      to-[#1f1f1f]
      px-8
      py-12
      text-center
      text-white
      "
    >
      <div className="mx-auto max-w-4xl">

        <span
          className="
          inline-block
          rounded-full
          bg-[#C8A45D]
          px-5
          py-2
          text-sm
          font-semibold
          uppercase
          tracking-widest
          "
        >
          Welcome to Royal Zahra
        </span>

        <h1
          className="
          mt-8
          text-5xl
          font-bold
          leading-tight
          md:text-6xl
          "
        >
          Luxury, Elegance &
          <br />
          Timeless Beauty
        </h1>

        <p
          className="
          mx-auto
          mt-8
          max-w-3xl
          text-lg
          leading-8
          text-gray-300
          "
        >
          Royal Zahra is your destination for premium perfumes,
          authentic Arabic attars, elegant jewelry, women's bags,
          makeup and beauty essentials. Every product is carefully
          selected to bring luxury, confidence and sophistication
          into your everyday life.
        </p>

      </div>
    </section>
  );
}