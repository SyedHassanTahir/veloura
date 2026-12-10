import {
    ShieldCheck,
    Gem,
    Gift,
    Package,
    Truck,
} from "lucide-react";

const features = [
    {
        icon: Gem,
        title: "Premium Quality",
        description:
                "Every gift is selected with care and chosen to feel special from the first moment.",
    },
    {
        icon: Package,
        title: "Beautiful Packaging",
        description:
                "Thoughtful presentation turns every delivery into a memorable unboxing.",
    },
    {
        icon: Truck,
        title: "Fast Delivery",
        description:
                "Reliable nationwide delivery helps your thoughtful surprise arrive on time.",
    },
    {
        icon: Gift,
        title: "Customized Gifts",
        description:
                "Add a personal touch to make your gift feel unmistakably theirs.",
  },
  {
        icon: ShieldCheck,
        title: "Secure Payments",
        description:
                "Choose from trusted payment options and shop with confidence.",
    },
];
export default function WhyChoose() {
    return (
        <section className="bg-[#F4F0E7] py-20 sm:py-24">

            <div className="mx-auto max-w-7xl px-6">

                <div className="text-center">

                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8c7950] sm:text-sm">
                        The Royal Zahra Promise
                    </p>

                    <h2 className="mt-4 text-4xl font-bold text-gray-900">
                        A little more care, in every detail
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-500">
                        From careful curation to dependable delivery, we make thoughtful gifting feel effortless.
                    </p>

                </div>

                <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">

                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.title}
                                className="group rounded-2xl border border-[#e9e1d2] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-7"
                            >
                                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1d1c18] text-[#C8A45D] transition-all duration-300 group-hover:scale-105">
                                    <Icon size={30} />
                                </div>

                                <h3 className="text-lg font-semibold text-[#191814]">
                                    {feature.title}
                                </h3>

                                <p className="mt-3 text-sm leading-6 text-[#70695c]">
                                    {feature.description}
                                </p>
                            </div>
                        );
                    })}

                </div>

            </div>

        </section>
    );
}