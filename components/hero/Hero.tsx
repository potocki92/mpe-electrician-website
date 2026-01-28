"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { HeroCanvas } from "./HeroCanvas";
import { HeroStats } from "./HeroStats";
import { Section } from "../section/Section";

export function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Section className="relative w-screen min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-20">
      <Section.Body className="px-4 z-10">
        <HeroCanvas />
        <div className="absolute inset-0 -z-10 bg-black">
          <picture>
            <source
              media="(min-width: 768px)"
              srcSet="/images/hero-tools-bg.png"
            />
            <Image
              src="/images/hero-tools-bg-mobile.png"
              /* SEO: Precyzyjny opis zdjęcia z użyciem słów kluczowych */
              alt="Instalacje elektryczne w domu jednorodzinnym - elektryk Jelenia Góra"
              fill
              sizes="100vw"
              className="object-cover opacity-60"
              priority={true}
            />
          </picture>
          <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/50 to-transparent" />
          <div className="absolute inset-0 bg-linear-to-t from-black/90 via-transparent to-black/40" />
        </div>

        <div className="relative z-10 w-screen max-w-7xl mx-auto px-6 md:px-12 text-left">
          <div className="max-w-3xl">
            {/* SEO: Główny nagłówek H1 z Twoją lokalizacją i specjalizacją */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
              Instalacje Elektryczne w <span className="text-yellow-500">Domach Jednorodzinnych</span> <br />
              <span className="text-3xl md:text-4xl lg:text-5xl opacity-90">Jelenia Góra i Bolesławiec</span>
            </h1>

            {/* SEO: Podnagłówek H2 uzupełniający ofertę */}
            <h2 className="text-xl md:text-2xl text-white/90 mb-6 leading-relaxed font-medium">
              Kompleksowe wykonawstwo • Pomiary • Modernizacje
            </h2>

            {/* SEO: Niewidoczny opis dla robotów, wzbogacony o intencję użytkownika */}
            <p className="sr-only">
              Profesjonalny elektryk oferujący instalacje elektryczne w domach jednorodzinnych na terenie Jeleniej Góry, Bolesławca i okolic. 
              Specjalizacja: nowe budownictwo, wymiana instalacji, odbiory i pomiary elektryczne.
            </p>

            <div className="flex flex-col gap-2 mb-10">
              <p className="text-lg md:text-xl text-yellow-500 font-semibold italic">
                Niemiecka precyzja na Twojej budowie
              </p>
              <p className="text-base md:text-lg text-white/70 leading-relaxed max-w-xl">
                2 lata doświadczenia przy projektach w Niemczech. 
                Gwarantuję porządek w rozdzielnicy i bezpieczeństwo wg rygorystycznych norm VDE.
              </p>
            </div>

            <Button
              aria-label="Skontaktuj się i zarezerwuj termin"
              className="cursor-pointer bg-yellow-500 text-black hover:bg-yellow-400 px-10 py-7 text-lg font-bold rounded-xl transition-all duration-300 hover:scale-105 shadow-lg shadow-yellow-500/20"
              onClick={() => scrollTo("contact")}
            >
              Darmowa wycena dla Twojego domu
            </Button>
          </div>
          <HeroStats />
        </div>
      </Section.Body>
    </Section>
  );
}
