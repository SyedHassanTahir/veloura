export default function ContactHero() {
  return (
    <section
      className="
      rounded-3xl
      bg-gradient-to-r
      from-black
      to-[#1f1f1f]
      px-8
      py-24
      text-center
      text-white
      "
    >
      <span
        className="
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
        Contact Royal Zahra
      </span>

      <h1 className="mt-8 text-5xl font-bold">
        We'd Love To Hear From You
      </h1>

      <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-300">
        Whether you have a question about your order, need help
        choosing a product, or simply want to get in touch,
        our team is always ready to assist you.
      </p>
    </section>
  );
}