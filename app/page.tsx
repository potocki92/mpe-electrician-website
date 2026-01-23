import { Navbar } from "@/components/navbar";
import { AvailabilityBar } from "@/components/availability-bar";
import { FeaturesGrid } from "@/components/features-grid";
import { Footer } from "@/components/footer";
import { Pricing } from "@/components/pricing";
import { Hero } from "@/components/hero/Hero";
import { ContactSection } from "@/components/contact/ContactSection";

export default function Home() {
  return (
    <main className="min-h-screen">
      <AvailabilityBar />
      <Navbar />
      <Hero />
      <FeaturesGrid />
      <Pricing />
      <ContactSection />
      <Footer />
      {/* <WhatsAppButton /> */}
    </main>
  );
}
