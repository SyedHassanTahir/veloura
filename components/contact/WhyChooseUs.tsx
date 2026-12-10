import {
  FaTruck,
  FaShieldAlt,
  FaLock,
  FaUndo,
  FaHeadset,
  FaGift,
} from "react-icons/fa";

const features = [
  {
    icon: FaTruck,
    title: "Fast Delivery",
    description: "Quick delivery across Pakistan.",
  },
  {
    icon: FaShieldAlt,
    title: "Premium Quality",
    description: "Thoughtfully chosen gift boxes, hampers and keepsakes.",
  },
  {
    icon: FaLock,
    title: "Secure Payments",
    description: "Safe and trusted payment methods.",
  },
  {
    icon: FaUndo,
    title: "Easy Returns",
    description: "Simple return process for eligible orders.",
  },
  {
    icon: FaHeadset,
    title: "Customer Support",
    description: "Our team is always ready to help.",
  },
  {
    icon: FaGift,
    title: "Personal Touches",
    description: "Customized gifts with thoughtful details for the recipient.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="mt-24">

      <h2 className="text-center text-4xl font-bold">
        Why Choose Royal Zahra?
      </h2>

      <p className="mx-auto mt-4 max-w-2xl text-center text-gray-500">
        We are committed to providing a premium shopping experience with quality products and exceptional customer service.
      </p>

      <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

        {features.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="
              rounded-3xl
              bg-white
              p-8
              shadow-sm
              transition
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
                {item.title}
              </h3>

              <p className="mt-4 text-gray-600">
                {item.description}
              </p>

            </div>
          );
        })}

      </div>

    </section>
  );
}