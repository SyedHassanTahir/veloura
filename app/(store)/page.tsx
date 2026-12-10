import { prisma } from "@/lib/prisma";
import Hero from "@/app/components/home/Hero";
import Categories from "@/app/components/home/Categories";
import FeaturedProducts from "@/app/components/home/featured-products/FeaturedProducts";
import LuxuryBanner from "@/app/components/home/LuxuryBanner";
import WhyChoose from "@/app/components/home/WhyChoose";
import Testimonials from "@/app/components/home/Testimonials";
import LuxuryQuote from "@/app/components/home/LuxuryQuote";
import Newsletter from "@/app/components/home/Newsletter";
import GiftGallery from "@/app/components/home/GiftGallery";
import Reveal from "@/app/components/motion/Reveal";

export default async function HomePage() {
  const featuredProducts = await prisma.product.findMany({
    where: {
      isActive: true,
      featured: true,
      giftType: { not: null },
    },
    include: {
      category: true,
      images: true,
    },
    orderBy: {
      createdAt: "desc",
    },
    take: 8,
  });

  const productSchema = featuredProducts.map((product) => ({
    "@type": "Product",
    name: product.name,
    image: product.images.map((image) => image.imageUrl),
    description: product.description,
    offers: {
      "@type": "Offer",
      priceCurrency: "PKR",
      price: product.price,
      availability:
        product.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
    },
    category: product.giftType,
  }));

  return (
    <>
      <Reveal><Hero /></Reveal>
      <Reveal><Categories /></Reveal>
      <Reveal><FeaturedProducts products={featuredProducts} /></Reveal>
      <Reveal><LuxuryBanner /></Reveal>
      <Reveal><WhyChoose /></Reveal>
      <Reveal><Testimonials /></Reveal>
      <Reveal><GiftGallery /></Reveal>
      <Reveal><LuxuryQuote /></Reveal>
      <Reveal><Newsletter /></Reveal>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Store",
            name: "Royal Zahra",
            logo: "/images/RoyalZahralogo.png",
            description:
              "Royal Zahra is Pakistan's premium gift marketplace for gift boxes, luxury hampers and customized gifts.",
            sameAs: [
              "https://www.facebook.com/",
              "https://www.instagram.com/",
            ],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Royal Zahra Gifts",
              itemListElement: productSchema,
            },
          }),
        }}
      />
    </>
  );
}
