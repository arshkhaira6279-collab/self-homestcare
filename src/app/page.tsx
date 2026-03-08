import Hero from "@/components/Hero";
import ServicesPreview from "@/components/ServicesPreview";
import CommunitySection from "@/components/CommunitySection";
import WhyChooseUs from "@/components/WhyChooseUs";
import InsideHomesGallery from "@/components/InsideHomesGallery";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactCards from "@/components/ContactCards";

export default function Home() {
  return (
    <main className="bg-white min-h-screen">
      <Hero />
      <ServicesPreview />
      <CommunitySection />
      <WhyChooseUs />
      <InsideHomesGallery />
      <TestimonialsSection />
      <ContactCards />
    </main>
  );
}
