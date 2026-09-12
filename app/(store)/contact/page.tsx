import ContactHero from "@/components/contact/ContactHero";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactForm from "@/components/contact/ContactForm";
import WhyChooseUs from "@/components/contact/WhyChooseUs";


export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#FAF9F7] px-6 pt-32 pb-16">
      <div className="mx-auto max-w-7xl">
        <ContactHero />
        <ContactInfo />
        <ContactForm />
        <WhyChooseUs />
     </div>
    </main>
  );
}