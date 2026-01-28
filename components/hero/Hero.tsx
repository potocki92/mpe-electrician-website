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
    <Section className="relative w-screen min-h-[100dvh] flex items-center justify-center overflow-hidden">
      <Section.Body className="px-0 z-10 w-full flex items-center justify-center">
        <HeroCanvas />
        
        {/* TŁO - TERAZ JAŚNIEJSZE */}
        <div className="absolute inset-0 -z-10 bg-zinc-900">
          <picture>
            <source
              media="(min-width: 768px)"
              srcSet="/images/hero-tools-bg.png"
            />
            <Image
              src="/images/hero-tools-bg-mobile.png"
              alt="Profesjonalne instalacje elektryczne Jelenia Góra Bolesławiec"
              fill
              sizes="100vw"
              className="object-cover opacity-60 md:opacity-70" // Zwiększona widoczność zdjęcia
              priority={true}
            />
          </picture>
          
          {/* Inteligentny overlay: Zamiast pełnej czerni, delikatny szary gradient dla czytelności */}
          <div className="absolute inset-0 bg-black/40 md:bg-transparent md:bg-gradient-to-r md:from-black/80 md:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60" />
        </div>

        {/* KONTENER GŁÓWNY - PEŁNE WYŚRODKOWANIE */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center justify-center text-center md:items-start md:text-left pt-12">
          
          <div className="max-w-3xl w-full">
            {/* SEO: H1 z Twoją specjalizacją i miastami */}
            <h1 className="text-[1.8rem] leading-[1.15] xs:text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 drop-shadow-md">
              Instalacje Elektryczne w <br className="hidden md:block" />
              <span className="text-yellow-500">Domach Jednorodzinnych</span>
              <span className="block text-[1.4rem] xs:text-2xl md:text-4xl mt-3 opacity-100 font-bold text-white uppercase tracking-tight">
                Jelenia Góra • Bolesławiec
              </span>
            </h1>

            <h2 className="text-base md:text-xl text-white font-semibold mb-8 bg-black/20 backdrop-blur-sm py-2 px-4 rounded-lg inline-block md:bg-transparent md:p-0">
              Kompleksowe Wykonawstwo • Pomiary • Modernizacje
            </h2>

            <div className="space-y-3 mb-12 flex flex-col items-center md:items-start">
              <p className="text-sm md:text-lg text-yellow-500 font-black uppercase tracking-[0.15em] drop-shadow-lg">
                Niemiecka precyzja (Normy VDE)
              </p>
              <p className="text-sm md:text-lg text-white font-medium leading-relaxed max-w-lg drop-shadow-md">
                2 lata doświadczenia w Niemczech. Gwarantuję porządek w rozdzielnicy i najwyższe standardy bezpieczeństwa.
              </p>
            </div>

            <div className="w-full flex justify-center md:justify-start mb-16">
              <Button
                aria-label="Darmowa wycena instalacji elektrycznej"
                className="w-full xs:w-auto bg-yellow-500 text-black hover:bg-yellow-400 px-14 py-8 text-xl font-black rounded-2xl transition-all shadow-2xl shadow-yellow-500/40 hover:scale-105 active:scale-95"
                onClick={() => scrollTo("contact")}
              >
                Darmowa wycena
              </Button>
            </div>
          </div>

          {/* STATYSTYKI NA SAMYM DOLE */}
          <div className="w-full md:mt-4">
            <HeroStats />
          </div>
        </div>
      </Section.Body>

      {/* SEO hidden tags remain intact */}
      <span className="sr-only">Elektryk Jelenia Góra, Bolesławiec, instalacje elektryczne domy jednorodzinne, uprawnienia SEP</span>
    </Section>
  );
}
