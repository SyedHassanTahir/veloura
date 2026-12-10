import {
  FaGem,
  FaShieldAlt,
  FaTruck,
  FaHeadset,
  FaGift,
  FaStar,
} from "react-icons/fa";

const features = [
  {
    icon: FaGem,
    title: "Premium Quality",
    description:
      "Every product is carefully selected to meet our high quality standards.",
  },
  {
    icon: FaShieldAlt,
    title: "Beautifully Presented",
    description:
      "Thoughtful packaging makes the moment of giving feel just as special.",
  },
  {
    icon: FaTruck,
    title: "Fast Delivery",
    description:
      "Reliable nationwide delivery with secure packaging.",
  },
  {
    icon: FaHeadset,
    title: "Customer Support",
    description:
      "Our support team is always ready to help before and after your purchase.",
  },
  {
    icon: FaGift,
    title: "Personal Touches",
    description:
      "Choose customized gifts and meaningful details for the person receiving them.",
  },
  {
    icon: FaStar,
    title: "Trusted Brand",
    description:
      "We are committed to building long-term trust with every customer.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="mt-24">

      <div className="text-center">

        <h2 className="text-4xl font-bold">
          Why Choose Royal Zahra?
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-gray-600">
          We&apos;re dedicated to providing a premium shopping experience
          from the moment you browse until your order reaches your doorstep.
        </p>

      </div>

      <div
        className="
        mt-14
        grid
        gap-8
        md:grid-cols-2
        xl:grid-cols-3
        "
      >
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.title}
              className="
              rounded-3xl
              bg-white
              p-8
              shadow-sm
              transition-all
              duration-300
              hover:-translate-y-2
              hover:shadow-xl
              "
            >
              <div
                className="
                flex
                h-16
                w-16
                items-center
                justify-center
                rounded-2xl
                bg-[#C8A45D]
                text-2xl
                text-white
                "
              >
                <Icon />
              </div>

              <h3 className="mt-6 text-xl font-bold">
                {feature.title}
              </h3>

              <p className="mt-4 leading-7 text-gray-600">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>

    </section>
  );
}