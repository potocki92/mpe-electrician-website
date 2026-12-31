import dynamic from "next/dynamic";

import { Suspense } from "react";
import { renderPortfolio } from "@/components/Portfolio";
import { siteConfig } from "@/lib/metadata";
import { HeroSection } from "@/components/features/hero";
import { Navbar } from "@/components/layout/navbar";
const About = dynamic(() =>
  import("@/components/features/about").then((mod) => mod.AboutSection),
);
const Services = dynamic(() =>
  import("@/components/services/Services").then((mod) => mod.Services),
);
const Contact = dynamic(() =>
  import("@/components/features/contact").then((mod) => mod.ContactSection),
);
const Footer = dynamic(() =>
  import("@/components/layout/footer").then((mod) => mod.Footer),
);
const WhatsAppButton = dynamic(() =>
  import("@/components/layout/whatsapp").then((mod) => mod.WhatsAppButton),
);

export default function Home() {
  const jsonLd={
    "@context":"https://schema.org",
    "@graph":[{
      "@type":"WebSite",
      "@id":siteConfig.url+"/#website",
      name:siteConfig.name,
      alternateName:"MPE",
      url:siteConfig.url+"/",
      inLanguage:"pl-PL",
      publisher:{"@id":siteConfig.url+"/#electrician"}
    },{
    "@type":"Electrician",
    "@id":siteConfig.url+"/#electrician",
    name:siteConfig.name,
    legalName:"MPE- INSTALACJE ELEKTRYCZNE Mateusz Potocki",
    url:siteConfig.url,description:siteConfig.description,
    logo:siteConfig.url+"/images/brand.png",
    image:siteConfig.url+"/images/hero-tools-bg.webp",
    telephone:process.env.NEXT_PUBLIC_CONTACT_TELEPHONE_NUMBER,
    email:process.env.NEXT_PUBLIC_CONTACT_EMAIL,
    taxID:"6121889056",
    address:{"@type":"PostalAddress",streetAddress:"ul. Cicha 5/4",postalCode:"59-700",addressLocality:"Bolesławiec",addressRegion:"Dolnośląskie",addressCountry:"PL"},
    areaServed:["Bolesławiec","Jelenia Góra"].map(name=>({"@type":"City",name})),
    hasOfferCatalog:{"@type":"OfferCatalog",name:"Usługi elektryczne w domach i mieszkaniach",
      itemListElement:["Układanie przewodów","Montaż gniazd i łączników","Montaż oświetlenia","Modernizacja instalacji elektrycznych"].map(name=>({
        "@type":"Offer",itemOffered:{"@type":"Service",name}
      }))}
    }]
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd).replace(/</g,"\\u003c")}}/>
      <Navbar />
      <main className="min-h-screen">
        <HeroSection />
        <About />
        <Services />
        <Suspense fallback={null}>{renderPortfolio()}</Suspense>
        <section className="mx-auto max-w-5xl px-6 py-10" aria-labelledby="local-work">
          <h2 id="local-work" className="mb-5 text-2xl font-bold">Elektryk w Bolesławcu, Jeleniej Górze i okolicach</h2>
          <details className="border-y py-4">
            <summary className="cursor-pointer font-semibold">Czy mogę zlecić wymianę jednego gniazdka lub montaż lampy?</summary>
            <p className="mt-3 leading-relaxed text-muted-foreground">Tak. Zajmuję się też drobnymi pracami w mieszkaniach. Podaj miejscowość, liczbę punktów i napisz, czy osprzęt jest już na miejscu. Potwierdzę możliwość dojazdu i termin.</p>
          </details>
          <details className="border-b py-4">
            <summary className="cursor-pointer font-semibold">Co przygotować do wyceny instalacji w domu?</summary>
            <p className="mt-3 leading-relaxed text-muted-foreground">Wystarczy miejscowość, etap budowy i orientacyjny zakres prac. Jeśli masz rzut pomieszczeń, zaznacz na nim gniazda, włączniki i oświetlenie. Przy modernizacji przyda się zdjęcie obecnej instalacji.</p>
          </details>
        </section>
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
