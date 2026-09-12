export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string;
}

export const categories: Category[] = [
  {
    id: 1,
    name: "Perfumes",
    slug: "perfumes",
    description: "Luxury fragrances for every occasion.",
    image: "",
  },
  {
    id: 2,
    name: "Jewelry",
    slug: "jewelry",
    description: "Elegant jewelry crafted for timeless beauty.",
    image: "",
  },
  {
    id: 3,
    name: "Women's Bags",
    slug: "bags",
    description: "Premium handbags and stylish clutches.",
    image: "",
  },
  {
    id: 4,
    name: "Makeup",
    slug: "makeup",
    description: "Beauty essentials for every look.",
    image: "",
  },
  {
    id: 5,
    name: "Body Spray",
    slug: "body-spray",
    description: "Long-lasting refreshing body sprays.",
    image: "",
  },
  {
    id: 6,
    name: "Attar",
    slug: "attar",
    description: "Premium Arabic and alcohol-free attars.",
    image: "",
  },
];