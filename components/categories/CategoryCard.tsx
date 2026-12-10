import Image from "next/image";
import Link from "next/link";

interface Category {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  description: string | null;
}

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({
  category,
}: CategoryCardProps) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="
        group
        overflow-hidden
        rounded-3xl
        bg-white
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-2
        hover:shadow-xl
      "
    >
      <div className="relative h-72 overflow-hidden">

        <Image
          src={category.image || "/images/gifts/gift-box-editorial.jpg"}
          alt={category.name}
          fill
          sizes="(max-width:768px) 100vw, 33vw"
          className="
            object-cover
            transition-transform
            duration-500
            group-hover:scale-110
          "
        />

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-t
            from-black/70
            via-black/20
            to-transparent
          "
        />

        <div
          className="
            absolute
            bottom-0
            left-0
            w-full
            p-6
            text-white
          "
        >
          <h2 className="text-2xl font-bold">
            {category.name}
          </h2>

          {category.description && (
            <p className="mt-2 text-sm text-gray-200">
              {category.description}
            </p>
          )}

          <span
            className="
              mt-5
              inline-block
              rounded-full
              bg-[#C8A45D]
              px-5
              py-2
              text-sm
              font-semibold
              text-white
              transition
              group-hover:bg-white
              group-hover:text-black
            "
          >
            Shop Now →
          </span>
        </div>

      </div>
    </Link>
  );
}