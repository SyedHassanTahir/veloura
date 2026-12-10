import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative isolate h-[60svh] min-h-[430px] max-h-[590px] overflow-hidden bg-[#FAF7F2] lg:h-[70vh] lg:min-h-[590px] lg:max-h-[760px]">
      <div className="absolute inset-0 hidden sm:block">
        <Image
          src="/images/gifts/hero-gift-edit.jpg"
          alt="Ivory gift boxes with satin ribbons on a warm neutral background"
          fill
          loading="eager"
          sizes="(max-width: 639px) 1px, 100vw"
          className="object-cover object-left"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-[#FAF7F2] via-[#FAF7F2]/85 to-transparent" />
      </div>
      <div className="absolute inset-x-0 top-0 h-[40%] sm:hidden">
        <Image
          src="/images/gifts/birthday-balloons.jpg"
          alt="A gift box beneath gold birthday balloons"
          fill
          loading="eager"
          sizes="(min-width: 640px) 1px, 100vw"
          className="object-cover object-[center_76%]"
        />
        <div className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-b from-transparent to-[#FAF7F2]" />
      </div>

      <div className="relative mx-auto flex h-full max-w-7xl items-end px-5 pb-6 sm:px-8 sm:pb-10 lg:items-center lg:justify-end lg:px-12 lg:py-12">
        <div className="relative z-10 max-w-2xl rounded-[24px] bg-transparent p-0 shadow-none sm:rounded-[28px] sm:bg-[#FAF7F2]/85 sm:p-7 sm:shadow-sm sm:backdrop-blur-sm lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none">
          <p className="inline-flex rounded-full border border-[#C8A45D]/50 bg-white/75 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#816827] sm:text-[11px]">
            Thoughtful gifting, beautifully done
          </p>

          <h1 className="mt-3 font-serif text-[2.1rem] font-medium leading-[1.12] tracking-tight text-[#111111] sm:mt-5 sm:text-5xl lg:text-[4.2rem]">
            Beautiful Gifts For Every Special Moment
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-[#625d53] sm:mt-5 sm:text-lg sm:leading-8">
            Premium gift boxes, hampers and customized surprises made with love.
          </p>

          <div className="mt-4 flex gap-2 sm:mt-7 sm:gap-3">
            <Link
              href="/shop"
              className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-[#C8A45D] px-3 py-2 text-xs font-semibold text-[#171510] transition duration-300 hover:-translate-y-0.5 hover:bg-[#b58f47] hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f742a] sm:min-h-12 sm:flex-none sm:px-7 sm:py-3 sm:text-sm"
            >
              Explore Gifts
            </Link>
            <Link
              href="/shop?giftType=Customized%20Gifts"
              className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full border border-[#292722]/25 bg-white/70 px-3 py-2 text-xs font-semibold text-[#292722] transition duration-300 hover:border-[#C8A45D] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f742a] sm:min-h-12 sm:flex-none sm:bg-transparent sm:px-7 sm:py-3 sm:text-sm"
            >
              Create Your Gift
            </Link>
          </div>

          <div className="mt-7 hidden items-center gap-3 text-sm text-[#726b5d] sm:mt-8 sm:flex">
            <span className="h-px w-10 bg-[#C8A45D]" />
            Made memorable, from the first look to the unboxing
          </div>
        </div>
      </div>
    </section>
  );
}
