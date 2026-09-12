import Link from "next/link";
import Image from "next/image";

export default function LuxuryBanner() {
    return (
        <section className="my-24 px-4 md:px-6 lg:px-8">
            <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[40px]">
                {/* Mobile Background Image (absolute fills the container) */}
                <div className="absolute inset-0 block md:hidden">
                    <Image
                        src="/images/banner/luxury-banner-mobile.jpg"
                        alt="Royal Zahra Mobile Banner"
                        fill
                        priority
                        className="object-cover object-center"
                    />
                </div>

                {/* Desktop Background Image (absolute fills the container) */}
                <div className="absolute inset-0 hidden md:block">
                    <Image
                        src="/images/banner/luxury-banner.jpg"
                        alt="Royal Zahra Desktop Banner"
                        fill
                        priority
                        className="object-cover object-center"
                    />
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/30" />

                {/* Content (This defines the actual height of the card) */}
                <div className="relative z-10 flex min-h-[550px] items-center justify-center px-6 py-16 text-center md:min-h-[450px] md:px-8">
                    <div className="max-w-3xl">
                        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.4em] text-gray-900 md:text-sm">
                            SIGNATURE COLLECTION
                        </p>

                        <h2 className="text-3xl font-bold leading-tight text-white md:text-6xl">
                            Experience Everyday Luxury
                        </h2>

                        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-100 md:mt-8 md:text-lg md:leading-8">
                            Discover curated perfumes, fashion, beauty essentials and
                            accessories designed to bring timeless elegance into every
                            moment.
                        </p>

                        <div className="mt-8 md:mt-10">
                            <Link
                                href="/shop"
                                className="inline-flex rounded-full border border-white bg-white px-8 py-3.5 text-base font-semibold text-black transition-all duration-300 hover:bg-transparent hover:text-white md:px-10 md:py-4 md:text-lg"
                            >
                                Explore Luxury →
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}