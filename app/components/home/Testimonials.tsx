import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Khan",
    role: "Verified Customer",
    rating: 5,
    review:
      "The quality exceeded my expectations. Every detail, from the packaging to the product itself, reflects true luxury.",
  },
  {
    name: "Ahmed Ali",
    role: "Verified Customer",
    rating: 5,
    review:
      "Shopping with Royal Zahra was effortless. Elegant products, premium quality and a seamless experience from start to finish.",
  },
  {
    name: "Ayesha Malik",
    role: "Verified Customer",
    rating: 4.5,
    review:
      "Royal Zahra has become my first choice for luxury essentials. Everything feels premium and beautifully crafted.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white py-24">

      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-gray-500">
            TESTIMONIALS
          </p>

          <h2 className="mt-4 text-4xl font-bold text-gray-900">
            Loved by Our Customers
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-500">
            Discover why our customers trust Royal Zahra for premium quality,
            timeless elegance and an exceptional shopping experience.
          </p>

        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">

          {testimonials.map((item) => (
            <div
              key={item.name}
              className="group rounded-3xl border border-gray-200 bg-[#faf8f6] p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="mb-6 flex">

                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}

              </div>

              <p className="text-lg leading-8 text-gray-600">
                “{item.review}”
              </p>

              <div className="mt-8">

                <h3 className="text-xl font-semibold text-gray-900">
                  {item.name}
                </h3>

                <p className="mt-1 text-gray-500">
                  {item.role}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}