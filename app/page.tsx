import { AvailabilityBar } from "@/components/availability-bar";
import { Navbar } from "@/components/navbar/Navbar";
import { Hero } from "@/components/hero/organisms/Hero";
import dynamic from "next/dynamic";
const About = dynamic(() => import("@/components/about/organisms").then(mod => mod.About));
const Services = dynamic(() => import("@/components/services/Services").then(mod => mod.Services));
const Contact = dynamic(() => import("@/components/contact/Contact").then(mod => mod.Contact), {
  ssr: false,
});
const Footer = dynamic(() => import("@/components/footer").then(mod => mod.Footer));
const WhatsAppButton = dynamic(() => import("@/components/whatsapp/molecules").then(mod => mod.WhatsAppButton));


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
