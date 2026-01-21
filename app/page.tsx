import { Navbar } from "@/components/navbar";
import { AvailabilityBar } from "@/components/availability-bar";
import { Hero } from "@/components/hero";
import { FeaturesGrid } from "@/components/features-grid";
import { Services } from "@/components/services";
import { ContactForm } from "@/components/contact-form";
import { AdminView } from "@/components/admin-view";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { Pricing } from "@/components/pricing";

export default function Home() {
  return (
    <main className="min-h-screen">
      <AvailabilityBar />
      <Navbar />
      <Hero />
      <FeaturesGrid />
      <Services />
      <Pricing />
      <ContactForm />
      <AdminView />
      <Footer />
      {/* <WhatsAppButton /> */}
    </main>
  );
}
