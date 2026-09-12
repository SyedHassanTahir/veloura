import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

const info = [
  {
    icon: FaPhoneAlt,
    title: "Phone",
    value: "+92 321 7770490",
  },
  {
    icon: FaEnvelope,
    title: "Email",
    value: "royalzahraofficial@gmail.com",
  },
  {
    icon: FaMapMarkerAlt,
    title: "Address",
    value: "Lahore, Pakistan",
  },
  {
    icon: FaClock,
    title: "Working Hours",
    value: "Mon - Sun | 9 AM - 12 PM",
  },
];

export default function ContactInfo() {
  return (
    <section className="mt-20">

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

        {info.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="
              rounded-3xl
              bg-white
              p-8
              text-center
              shadow-sm
              transition
              hover:-translate-y-2
              hover:shadow-xl
              "
            >
              <div
                className="
                mx-auto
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
                {item.value}
              </p>

            </div>
          );
        })}

      </div>
    </section>
  );
}