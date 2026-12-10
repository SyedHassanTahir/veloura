import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Khan",
    rating: 5,
    review:
      "The hamper arrived beautifully presented and made the birthday feel even more special.",
  },
  {
    name: "Ahmed Ali",
    rating: 5,
    review:
      "The gift box looked lovely and the delivery was right on time. I will be ordering again.",
  },
  {
    name: "Ayesha Malik",
    rating: 5,
    review:
      "I loved being able to choose a personal gift. The packaging and little details were wonderful.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8c7950] sm:text-sm">
            KIND WORDS
          </p>
          <h2 className="mt-4 font-serif text-3xl font-medium text-[#111111] sm:text-4xl">
            Moments worth sharing
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#70695c]">
            A few kind words from people who chose Royal Zahra for their special
            moments.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.name}
              className="group rounded-2xl border border-[#e9e1d2] bg-[#FAF7F2] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8"
            >
              <div
                className="mb-5 flex"
                role="img"
                aria-label={`${item.rating} out of 5 stars`}
              >
                {Array.from({ length: item.rating }).map((_, index) => (
                  <Star
                    key={index}
                    size={17}
                    className="fill-[#C8A45D] text-[#C8A45D]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="text-base leading-7 text-[#514c42]">
                “{item.review}”
              </p>
              <h3 className="mt-7 font-semibold text-[#191814]">{item.name}</h3>
              <p className="mt-1 text-sm text-[#80796c]">Royal Zahra customer</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
