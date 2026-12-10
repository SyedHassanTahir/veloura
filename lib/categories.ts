import { giftCategories } from "@/lib/gift-marketplace";

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string;
}

export const categories: Category[] = giftCategories.map((category, index) => ({
  id: index + 1,
  name: category.name,
  slug: category.slug,
  description: category.description,
  image: category.image,
}));