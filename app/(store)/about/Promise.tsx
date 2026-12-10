import { FaCheckCircle } from "react-icons/fa";

const promises = [
  "Thoughtfully curated gifts",
  "Beautiful presentation",
  "Secure payment methods",
  "Reliable nationwide delivery",
  "Helpful customer support",
  "A personal touch wherever possible",
];

export default function Promise() {
  return (
    <section className="mt-24">

      <h2 className="text-center text-4xl font-bold">
        Our Promise
      </h2>

      <div
        className="
        mt-14
        grid
        gap-6
        md:grid-cols-2
        "
      >
        {promises.map((item) => (
          <div
            key={item}
            className="
            flex
            items-center
            gap-4
            rounded-2xl
            bg-white
            p-6
            shadow-sm
            "
          >
            <FaCheckCircle
              className="text-2xl text-[#C8A45D]"
            />

            <span className="font-medium">
              {item}
            </span>
          </div>
        ))}
      </div>

    </section>
  );
}