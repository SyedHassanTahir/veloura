import { prisma } from "@/lib/prisma";
import CategoryCard from "@/components/categories/CategoryCard";

export default async function CategoriesPage() {
  const categories = await prisma.category.findMany({
    where: {
      isActive: true,
      isDeleted: false,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <main
      className="
      min-h-screen
      bg-[#FAF9F7]
      pt-32
      pb-16
      px-6
      "
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}

        <div className="text-center">

          <h1
            className="
            text-4xl
            font-bold
            text-gray-900
            "
          >
            Our Categories
          </h1>

          <p
            className="
            mx-auto
            mt-4
            max-w-2xl
            text-gray-600
            "
          >
            Explore our carefully selected collections.
          </p>

        </div>

        {/* Categories Grid */}

        <div
          className="
          mt-14
          grid
          gap-8
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-3
          "
        >
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
            />
          ))}
        </div>

      </div>
    </main>
  );
}