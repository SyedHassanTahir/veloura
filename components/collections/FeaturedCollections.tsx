import CategoryCard from "@/app/components/home/CategoryCard";
import { giftCategories } from "@/lib/gift-marketplace";

export default function FeaturedCollections() {
  return (
    <section className="mt-12 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
      {giftCategories.map((category) => (
        <CategoryCard key={category.slug} category={category} />
      ))}
    </section>
  );
}
