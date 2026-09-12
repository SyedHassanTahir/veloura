import {
    ShieldCheck,
    Gem,
    Headset,
    Sparkles,
} from "lucide-react";

const features = [
    {
        icon: Gem,
        title: "Crafted with Excellence",
        description:
            "Every Royal Zahra creation is designed with exceptional craftsmanship and premium materials.",
    },
    {
        icon: ShieldCheck,
        title: "Trusted Quality",
        description:
            "Quality is at the heart of everything we create, ensuring confidence in every purchase.",
    },
    {
        icon: Sparkles,
        title: "Designed for Elegance",
        description:
            "Our collections are created to bring sophistication, confidence and timeless style into everyday life.",
    },
    {
        icon: Headset,
        title: "Customer First",
        description:
            "From your first visit to your final purchase, we're committed to delivering an exceptional experience.",
    },
];
export default function WhyChoose() {
    return (
        <section className="py-24 bg-[#faf8f6]">

            <div className="mx-auto max-w-7xl px-6">

                <div className="text-center">

                    <p className="text-sm font-semibold uppercase tracking-[0.35em] text-gray-500">
                        The Royal Zahra Promise
                    </p>

                    <h2 className="mt-4 text-4xl font-bold text-gray-900">
                        Crafted for Those Who Appreciate Luxury
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-500">
                        At Royal Zahra, every detail reflects our commitment to quality,
                        elegance and an exceptional luxury experience.
                    </p>

                </div>

                <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.title}
                                className="group rounded-3xl bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                            >
                                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-black text-white transition-all duration-300 group-hover:scale-110">
                                    <Icon size={30} />
                                </div>

                                <h3 className="text-xl font-semibold text-gray-900">
                                    {feature.title}
                                </h3>

                                <p className="mt-4 leading-7 text-gray-500">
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