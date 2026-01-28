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
              /* SEO: Alt uderzający w intencję klienta */
              alt="Montaż instalacji elektrycznej w domu jednorodzinnym - elektryk Bolesławiec"
              fill
              sizes="100vw"
              className="object-cover opacity-30 md:opacity-60"
              priority={true}
            />
          </picture>
          {/* Lepsze przyciemnienie pod biały tekst na mobile */}
          <div className="absolute inset-0 bg-black/50 md:bg-transparent md:bg-gradient-to-r md:from-black/90 md:via-black/40 md:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/90" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12">
          {/* Centrowanie na mobile (items-center), lewo na desktop (md:items-start) */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-6 md:gap-8">
            
            <div className="max-w-3xl w-full">
              {/* SEO: H1 z najważniejszymi frazami lokalnymi i branżowymi */}
              <h1 className="text-[1.65rem] leading-[1.2] xs:text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4">
                Instalacje Elektryczne w <br className="hidden md:block" />
                <span className="text-yellow-500 text-[1.80rem] xs:text-3xl md:text-5xl lg:text-6xl">Domach Jednorodzinnych</span>
                <span className="block text-[1.3rem] xs:text-2xl md:text-4xl mt-2 opacity-95 font-semibold text-white">
                  Jelenia Góra i Bolesławiec
                </span>
              </h1>

              {/* SEO: H2 zawierający usługi generujące zapytania */}
              <h2 className="text-base md:text-xl text-white/90 mb-6 font-medium md:border-l-2 md:border-yellow-500 md:pl-4">
                Kompleksowe Wykonawstwo • Pomiary • Modernizacje • Systemy Smart Home
              </h2>

              <div className="space-y-2 mb-8 flex flex-col items-center md:items-start">
                <p className="text-sm md:text-lg text-yellow-500 font-extrabold uppercase tracking-widest">
                  Niemiecka precyzja (Normy VDE)
                </p>
                <p className="text-sm md:text-lg text-white/80 leading-relaxed max-w-xl">
                  {/* SEO: Naturalne użycie frazy "bezpieczeństwo" i "rodzina" */}
                  2 lata doświadczenia w Niemczech. Gwarantuję porządek w rozdzielnicy i najwyższe standardy bezpieczeństwa dla Twojej rodziny.
                </p>
              </div>

              {/* SEO: Niewidoczne dla oka, czytelne dla Google (Hidden Keywords) */}
              <span className="sr-only">
                Usługi elektryczne Jelenia Góra, instalacje w nowych domach Bolesławiec, uprawnienia SEP, odbiory instalacji, wymiana starej instalacji elektrycznej.
              </span>

              <div className="w-full flex justify-center md:justify-start">
                <Button
                  aria-label="Zamów darmową wycenę instalacji"
                  className="w-full xs:w-auto bg-yellow-500 text-black hover:bg-yellow-400 px-12 py-7 text-lg font-bold rounded-xl transition-all shadow-lg shadow-yellow-500/40 active:scale-95"
                  onClick={() => scrollTo("contact")}
                >
                  Darmowa wycena
                </Button>
              </div>
            </div>

            {/* Statystyki: Dzięki wyśrodkowaniu nadrzędnego flexa, tutaj też będzie symetrycznie */}
            <div className="w-full pt-6 md:pt-4">
              <HeroStats />
            </div>
          </div>
        </div>
      </Section.Body>
    </Section>
  );
}
