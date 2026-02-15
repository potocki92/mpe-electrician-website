import dynamic from "next/dynamic";

import { AvailabilityBar } from "@/components/availability-bar";
import { HeroSection } from "@/components/organisms/hero";
import { Navbar } from "@/components/organisms/navbar";
const About = dynamic(() => import("@/components/organisms/about/Section").then(mod => mod.AboutSection));
const Services = dynamic(() => import("@/components/services/Services").then(mod => mod.Services));
const Contact = dynamic(() => import("@/components/contact/Contact").then(mod => mod.Contact));
const Footer = dynamic(() => import("@/components/layout/footer").then(mod => mod.Footer));
const WhatsAppButton = dynamic(() => import("@/components/whatsapp/molecules").then(mod => mod.WhatsAppButton));


export default function Home() {
  return (
    <>
      {/* <AvailabilityBar /> */}
      <Navbar />
      <main className="min-h-screen">
        <HeroSection />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
