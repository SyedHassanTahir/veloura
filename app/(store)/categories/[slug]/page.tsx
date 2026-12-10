import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import ProductCard from "@/app/components/shop/ProductCard";
import { giftCategories } from "@/lib/gift-marketplace";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function CategoryPage({
  params,
}: PageProps) {
  const { slug } = await params;

  if (!giftCategories.some((giftCategory) => giftCategory.slug === slug)) {
    notFound();
  }

  const category = await prisma.category.findFirst({
    where: {
      slug,
      isActive: true,
      isDeleted: false,
    },
  });

  if (!category) {
    notFound();
  }

  const products = await prisma.product.findMany({
    where: {
      categoryId: category.id,
      isActive: true,
      giftType: { not: null },
    },
    include: {
      category: true,
      images: true,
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

        <h1 className="font-serif text-4xl font-medium text-[#171714] sm:text-5xl">
          {category.name}
        </h1>

        {category.description && (
          <p className="mt-4 max-w-2xl text-gray-600">
            {category.description}
          </p>
        )}

        <div className="mt-14">

          {products.length === 0 ? (

            <div
              className="
              rounded-3xl
              bg-white
              p-16
              text-center
              shadow-sm
              "
            >
              <h2 className="text-3xl font-bold">
                No Gifts Yet
              </h2>

              <p className="mt-4 text-gray-500">
                Gifts in this category will appear once they are added and
                classified in the Admin Panel.
              </p>
            </div>

          ) : (

            <div
              className="
              grid
              grid-cols-1
              gap-6
              sm:grid-cols-2
              lg:grid-cols-3
              xl:grid-cols-4
              "
            >
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>

          )}

        </div>

      </div>
    </main>
  );
}