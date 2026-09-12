import { prisma } from "@/lib/prisma";

import Hero from "@/app/components/home/Hero";
import Categories from "@/app/components/home/Categories";
import FeaturedProducts from "@/app/components/home/featured-products/FeaturedProducts";
import LuxuryBanner from "@/app/components/home/LuxuryBanner";
import WhyChoose from "@/app/components/home/WhyChoose";
import Testimonials from "@/app/components/home/Testimonials";
import LuxuryQuote from "@/app/components/home/LuxuryQuote";
import Newsletter from "@/app/components/home/Newsletter";


export default async function HomePage() {


  const categories =
    await prisma.category.findMany({

      where:{
        isActive:true,
        isDeleted:false,
      },

      orderBy:{
        createdAt:"desc"
      },

      take:6

    });



  const featuredProducts =
    await prisma.product.findMany({

      where:{
        isActive:true,
        featured:true,
      },

      include:{
        category:true,
        images:true,
      },

      orderBy:{
        createdAt:"desc"
      },

      take:8

    });



  // Dynamic Product SEO Schema

  const productSchema = featuredProducts.map((product)=>({

    "@type":"Product",

    "name":product.name,

    "image":
      product.images.map(
        img=>img.imageUrl
      ),

    "description":
      product.description,


    "offers":{

      "@type":"Offer",

      "priceCurrency":"PKR",

      "price":
        product.price,


      "availability":
        product.stock > 0
        ?
        "https://schema.org/InStock"
        :
        "https://schema.org/OutOfStock"

    },


    "category":
      product.category?.name || "Luxury Products"

  }));




return (

<>


<Hero />


<Categories
categories={categories}
/>



<FeaturedProducts
products={featuredProducts}
/>



<LuxuryBanner />

<WhyChoose />

<Testimonials />

<LuxuryQuote />

<Newsletter />





<script

type="application/ld+json"

dangerouslySetInnerHTML={{

__html:JSON.stringify({

"@context":"https://schema.org",

"@type":"Store",


"name":"Royal Zahra",


"logo":
"/images/RoyalZahralogo.png",


"description":
"Royal Zahra luxury online store in Pakistan offering perfumes, fashion, jewelry, makeup and beauty products.",


"url":
"https://your-domain.com",


"sameAs":[

"https://www.facebook.com/",

"https://www.instagram.com/"

],


"hasOfferCatalog":{

"@type":"OfferCatalog",

"name":"Royal Zahra Products",

"itemListElement":productSchema

}



})

}}

/>



</>

);

}