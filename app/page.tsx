import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { WhyMe } from "@/components/why-me";
import { GermanQuality } from "@/components/german-quality";
import { ContactForm } from "@/components/contact-form";
import { AdminView } from "@/components/admin-view";
import { Footer } from "@/components/footer";
import { AvailabilityBar } from "@/components/availability-bar";
import { WhatsAppButton } from "@/components/whatsapp-button";

export default function Home() {
  return (
    <main className="min-h-screen">
      <AvailabilityBar />
      <Hero />
      <Services />
      <GermanQuality />
      <WhyMe />
      <ContactForm />
      <AdminView />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
