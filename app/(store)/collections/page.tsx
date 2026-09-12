import CollectionHero from "@/components/collections/CollectionHero";
import FeaturedCollections from "@/components/collections/FeaturedCollections";


export default function CollectionPage() {

  return (

    <main className="
    min-h-screen
    bg-[#FAF9F7]
    px-6
    pt-32
    pb-16
    ">

      <div className="
      mx-auto
      max-w-7xl
      ">

        <CollectionHero />

        <FeaturedCollections />

      </div>

    </main>

  );
}