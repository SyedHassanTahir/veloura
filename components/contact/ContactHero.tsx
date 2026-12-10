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
        We&apos;d Love To Hear From You
      </h1>

      <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-300">
        Need a hand choosing a gift, have a question about delivery, or want to
        create something personal? Our team is ready to help.
      </p>
    </section>
  );
}