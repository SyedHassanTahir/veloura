import Image from "next/image";
import Link from "next/link";

const galleryItems = [
  {
    label: "A birthday, beautifully wrapped",
    image: "/images/gifts/birthday-balloons.jpg",
    href: "/shop?occasion=Birthday",
  },
  {
    label: "A keepsake for two",
    image: "/images/gifts/rose-gift-box.jpg",
    href: "/shop?occasion=Anniversary",
  },
  {
    label: "Thoughtful hamper details",
    image: "/images/gifts/basket-hamper.jpg",
    href: "/shop?giftType=Luxury%20Hampers",
  },
  {
    label: "A keepsake to welcome a little one",
    image: "/images/gifts/baby-gifts.jpg",
    href: "/shop?giftType=Baby%20Gifts",
  },
];

export default function GiftGallery() {
  return (
    <section className="bg-[#FAF7F2] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8c7950]">
              A little inspiration
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#111111] sm:text-4xl">
              The Royal Zahra gift edit
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-sm font-semibold text-[#65552d] underline decoration-[#C8A45D] underline-offset-4 transition hover:text-[#111111]"
          >
            Discover the collection
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-4">
          {galleryItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group overflow-hidden rounded-2xl border border-[#e9e1d2] bg-white"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.label}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 300px"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <p className="px-3 py-3 text-xs font-medium text-[#4c473d] sm:px-4 sm:text-sm">
                {item.label}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
