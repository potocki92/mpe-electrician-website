import { AvailabilityBar } from "@/components/availability-bar";
import { Hero } from "@/components/hero/organisms/Hero";
import { Services } from "@/components/services/Services";
import { Contact } from "@/components/contact/Contact";
import { About } from "@/components/about/organisms";
import { Navbar } from "@/components/navbar/Navbar";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp/molecules";

export default function Home() {
  return (
    <>
      {/* <AvailabilityBar /> */}
      <Navbar />
      <main className="min-h-screen">
        <Hero />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
