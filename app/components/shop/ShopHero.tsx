import Image from "next/image";
import Link from "next/link";

export default function ShopHero() {
  return (
    <section className="relative isolate min-h-[430px] overflow-hidden bg-[#eee7da]">
      <div className="absolute inset-0">
        <Image
          src="/images/gifts/gift-box-editorial.jpg"
          alt=""
          fill
          loading="eager"
          sizes="100vw"
          className="object-cover object-[25%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAF7F2] via-[#FAF7F2]/80 to-[#FAF7F2]/10 md:bg-gradient-to-l md:from-[#FAF7F2] md:via-[#FAF7F2]/90 md:to-transparent" />
      </div>

      <div className="relative mx-auto flex min-h-[430px] max-w-7xl items-end px-5 pt-16 pb-8 sm:px-8 sm:pt-0 sm:pb-12 md:items-center md:justify-end md:px-12 md:py-12">
        <div className="relative z-10 max-w-2xl">
          <p className="hidden text-xs font-semibold uppercase tracking-[0.3em] text-[#806a39] sm:block">
            The Royal Zahra gift edit
          </p>
          <h1 className="mt-4 max-w-xl font-serif text-4xl font-medium leading-tight text-[#171714] sm:text-5xl">
            Find a gift that says it beautifully.
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-6 text-[#625d53] sm:mt-5 sm:text-base sm:leading-7">
            Browse keepsakes, gift boxes and thoughtfully assembled hampers for
            all of life’s special moments.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-[11px] font-medium text-[#5e5647] sm:mt-7 sm:gap-3 sm:text-xs">
            <span className="rounded-full border border-[#d6c9ad] bg-white/70 px-4 py-2">
              Personal touches
            </span>
            <span className="rounded-full border border-[#d6c9ad] bg-white/70 px-4 py-2">
              Beautiful packaging
            </span>
            <span className="rounded-full border border-[#d6c9ad] bg-white/70 px-4 py-2">
              Nationwide delivery
            </span>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/categories"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#171714] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#C8A45D] hover:text-[#171714] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f742a]"
            >
              Browse by Occasion
            </Link>
            <Link
              href="/shop?giftType=Customized%20Gifts"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#292722]/25 bg-white/60 px-6 py-3 text-sm font-semibold text-[#292722] transition hover:border-[#C8A45D] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f742a] md:bg-transparent"
            >
              Create a Gift
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
