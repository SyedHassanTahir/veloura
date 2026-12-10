import Image from "next/image";
import Link from "next/link";

export default function LuxuryBanner() {
  return (
    <section className="px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[28px] border border-[#e7dcc5] bg-[#efe6d5] md:grid-cols-[1.15fr_0.85fr]">
        <div className="flex flex-col items-start justify-center px-7 py-12 sm:px-12 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8c7950]">
            A gift, made personal
          </p>
          <h2 className="mt-4 max-w-xl font-serif text-3xl font-medium leading-tight text-[#171714] sm:text-4xl">
            Create Your Perfect Gift
          </h2>
          <p className="mt-4 max-w-lg text-base leading-7 text-[#655d4d]">
            Choose a thoughtful starting point and make it your own. Our team is
            here to help you create something worth remembering.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/shop?giftType=Customized%20Gifts"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#C8A45D] px-6 py-3 text-sm font-semibold text-[#171510] transition hover:-translate-y-0.5 hover:bg-[#c7a12d]"
            >
              Explore Custom Gifts
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#332d20]/30 px-6 py-3 text-sm font-semibold text-[#332d20] transition hover:bg-white/70"
            >
              Talk to our team
            </Link>
          </div>
        </div>
        <div className="relative min-h-64 bg-[#e6dac2] md:min-h-[390px]">
          <Image
            src="/images/gifts/rose-gift-box.jpg"
            alt="Gift boxes and a rose presented for a special occasion"
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
