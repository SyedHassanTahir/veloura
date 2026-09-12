import { FaCheckCircle } from "react-icons/fa";

const promises = [
  "Premium quality products",
  "100% authentic collection",
  "Secure payment methods",
  "Fast nationwide delivery",
  "Friendly customer support",
  "Customer satisfaction comes first",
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