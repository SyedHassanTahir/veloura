import AboutHero from "@/app/(store)/about/AboutHero";
import OurStory from "@/app/(store)/about/OurStory";
import WhyChooseUs from "@/app/(store)/about/WhyChooseUs";
import Mission from "@/app/(store)/about/Mission";
import Promise from "@/app/(store)/about/Promise";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#FAF9F7] px-6 pt-32 pb-16">
      <div className="mx-auto max-w-7xl space-y-20">
        <AboutHero />
        <OurStory />
        <WhyChooseUs />
        <Mission />
        <Promise />
      </div>
    </main>
  );
}