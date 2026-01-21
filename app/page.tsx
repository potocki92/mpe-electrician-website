import { Navbar } from "@/components/navbar";
import { AvailabilityBar } from "@/components/availability-bar";
import { Hero } from "@/components/hero";
import { FeaturesGrid } from "@/components/features-grid";
import { Services } from "@/components/services";
import { AdminView } from "@/components/admin-view";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { Pricing } from "@/components/pricing";
import { ContactForm } from "@/components/contact/ContactForm";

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
