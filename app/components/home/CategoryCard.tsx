import Image from "next/image";
import Link from "next/link";
import type { giftCategories } from "@/lib/gift-marketplace";

interface CategoryCardProps {
  category: (typeof giftCategories)[number];
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/shop?${category.filterKey}=${encodeURIComponent(category.filterValue)}`}
      className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative h-48 sm:h-60">
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute bottom-0 p-4 text-white sm:p-6">
          <h3 className="text-xl font-semibold sm:text-2xl">{category.name}</h3>
          <p className="mt-2 text-xs leading-5 text-white/90 sm:text-sm">
            {category.description}
          </p>
        </div>
      </div>
    </Link>
  );
}
