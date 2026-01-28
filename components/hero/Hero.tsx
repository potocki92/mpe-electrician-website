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
    <Section className="relative w-screen min-h-[100dvh] flex items-center justify-center overflow-hidden pt-20 pb-10 md:pt-32 md:pb-20">
      <Section.Body className="px-0 z-10 w-full">
        <HeroCanvas />
        <div className="absolute inset-0 -z-10 bg-black">
          <picture>
            <source
              media="(min-width: 768px)"
              srcSet="/images/hero-tools-bg.png"
            />
            <Image
              src="/images/hero-tools-bg-mobile.png"
              alt="Instalacje elektryczne domów jednorodzinnych Jelenia Góra Bolesławiec"
              fill
              sizes="100vw"
              className="object-cover opacity-40 md:opacity-60"
              priority={true}
            />
          </picture>
          {/* SEO: Inteligentny gradient - mocniejszy na dole, gdzie są statystyki */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/90 md:bg-gradient-to-r md:from-black/80 md:via-black/40 md:to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col gap-6 md:gap-8">
            <div className="max-w-3xl">
              {/* Responsywny H1 - mniejszy na mobile, żeby nie rozwalał layoutu */}
              <h1 className="text-[1.75rem] leading-[1.2] xs:text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4">
                Instalacje Elektryczne w <span className="text-yellow-500">Domach Jednorodzinnych</span>
                <span className="block text-[1.5rem] xs:text-2xl md:text-4xl mt-1 opacity-90">
                  Jelenia Góra i Bolesławiec
                </span>
              </h1>

              <h2 className="text-base md:text-xl text-white/90 mb-4 font-medium border-l-2 border-yellow-500 pl-4">
                Kompleksowe wykonawstwo • Pomiary • Modernizacje
              </h2>

              <div className="space-y-2 mb-8">
                <p className="text-sm md:text-lg text-yellow-500 font-bold uppercase tracking-wider">
                  Niemiecka precyzja (Normy VDE)
                </p>
                <p className="text-sm md:text-lg text-white/80 leading-relaxed max-w-xl">
                  2 lata doświadczenia w Niemczech. Gwarantuję porządek w rozdzielnicy i najwyższe standardy bezpieczeństwa dla Twojej rodziny.
                </p>
              </div>

              <Button
                aria-label="Darmowa wycena"
                className="w-full sm:w-auto bg-yellow-500 text-black hover:bg-yellow-400 px-8 py-6 text-base md:text-lg font-bold rounded-xl transition-all shadow-lg shadow-yellow-500/20 active:scale-95"
                onClick={() => scrollTo("contact")}
              >
                Darmowa wycena
              </Button>
            </div>

            {/* Statystyki z Twojego oryginału - teraz mają więcej oddechu */}
            <div className="w-full pt-4 md:pt-0">
              <HeroStats />
            </div>
          </div>
        </div>
      </Section.Body>
    </Section>
  );
}
