import { Navbar } from "@/components/navbar";
import { AvailabilityBar } from "@/components/availability-bar";
import { FeaturesGrid } from "@/components/features-grid";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero/Hero";
import { Services } from "@/components/services/Services";
import { Contact } from "@/components/contact/Contact";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* <AvailabilityBar /> */}
      <Navbar />
      <Hero />
      <FeaturesGrid />
      <Services />
      <Contact/>
      <Footer />
      {/* <WhatsAppButton /> */}
    </main>
  );
}
