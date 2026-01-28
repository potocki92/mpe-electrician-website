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
    <Section className="relative w-screen min-h-[100dvh] flex items-center overflow-hidden pt-20 pb-10">
      <Section.Body className="px-0 z-10 w-full">
        <HeroCanvas />
        
        {/* TŁO: Rozjaśnione zdjęcie z inteligentnym gradientem */}
        <div className="absolute inset-0 -z-10 bg-zinc-900">
          <picture>
            <source
              media="(min-width: 768px)"
              srcSet="/images/hero-tools-bg.png"
            />
            <Image
              src="/images/hero-tools-bg-mobile.png"
              alt="Instalacje elektryczne w domach jednorodzinnych Jelenia Góra Bolesławiec"
              fill
              sizes="100vw"
              className="object-cover opacity-70 md:opacity-60 object-[70%_center] md:object-center"
              priority={true}
            />
          </picture>
          
          {/* SEO & Design: Gradient od lewej strony, by tekst był czytelny na jaśniejszym tle */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 md:hidden" />
        </div>

        {/* KONTENER: Spójne wyrównanie do lewej (text-left) na każdej rozdzielczości */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-center min-h-[80dvh]">
          
          <div className="flex flex-col items-start text-left gap-6 md:gap-10">
            
            <div className="max-w-3xl w-full">
              {/* SEO: H1 - precyzyjne skalowanie tekstu, by nie dotykał prawej krawędzi */}
              <h1 className="text-[1.85rem] leading-[1.1] xs:text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 drop-shadow-lg">
                Instalacje <br />
                Elektryczne w <br />
                <span className="text-yellow-500">Domach <br className="xs:hidden" /> Jednorodzinnych</span>
                <span className="block text-[1.2rem] xs:text-2xl md:text-4xl mt-4 opacity-100 font-bold text-white uppercase tracking-tight border-t border-yellow-500/30 pt-4 w-fit">
                  Jelenia Góra • Bolesławiec
                </span>
              </h1>

              {/* H2: Profesjonalna belka boczna dodająca prestiżu */}
              <h2 className="text-base md:text-xl text-white/90 mb-8 font-medium border-l-4 border-yellow-500 pl-4 py-1">
                Kompleksowe Wykonawstwo • Pomiary • Modernizacje
              </h2>

              <div className="space-y-4 mb-10">
                <p className="text-xs md:text-lg text-yellow-500 font-black uppercase tracking-[0.2em]">
                  Niemiecka precyzja (Normy VDE)
                </p>
                <p className="text-sm md:text-lg text-white font-medium leading-relaxed max-w-md drop-shadow-md">
                  2 lata doświadczenia w Niemczech. Gwarantuję porządek w rozdzielnicy i najwyższe standardy bezpieczeństwa.
                </p>
              </div>

              <div className="w-full flex justify-start">
                <Button
                  aria-label="Darmowa wycena instalacji"
                  className="w-full xs:w-auto bg-yellow-500 text-black hover:bg-yellow-400 px-12 py-7 text-lg font-black rounded-xl transition-all shadow-xl shadow-yellow-500/20 active:scale-95"
                  onClick={() => scrollTo("contact")}
                >
                  Darmowa wycena
                </Button>
              </div>
            </div>

            {/* STATYSTYKI: Wyrównane do lewej na mobile, tak jak reszta treści */}
            <div className="w-full pt-8 md:pt-4">
              <HeroStats />
            </div>
          </div>
        </div>
      </Section.Body>

      {/* SEO hidden tags remain intact for indexing */}
      <span className="sr-only">Elektryk Jelenia Góra, Bolesławiec, instalacje elektryczne domy jednorodzinne</span>
    </Section>
  );
}
