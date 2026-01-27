"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { HeroCanvas } from "./HeroCanvas";
import { HeroStats } from "./HeroStats";
import { ThankYouModal } from "../contact/ThankYouModal";
import { Section } from "../section/Section";

export function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Section className="relative w-screen min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-20">
      <Section.Body className="px-4 z-10">
        <ThankYouModal isOpen={false} onClose={() => {}} />
        <HeroCanvas />
        <div className="absolute inset-0 -z-10 bg-black">
          <picture>
            <source
              media="(min-width: 768px)"
              srcSet="/images/hero-tools-bg.png"
            />
            <Image
              src="/images/hero-tools-bg-mobile.png"
              alt="Tło z narzędziami elektrycznymi"
              fill
              className="object-cover opacity-60"
              priority
            />
          </picture>
          <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/50 to-transparent" />
          <div className="absolute inset-0 bg-linear-to-t from-black/90 via-transparent to-black/40" />
        </div>

        <div className="relative z-10 w-screen max-w-7xl mx-auto px-6 md:px-12 text-left">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-tight">
              Profesjonalne <br />
              <span className="text-yellow-500">Instalacje Elektryczne</span>
            </h1>

            <p className="text-xl md:text-2xl text-white mb-6 leading-relaxed font-medium">
              Niemiecka Jakość w Twoim Domu
            </p>

            <p className="text-base md:text-lg text-white/70 mb-10 leading-relaxed max-w-xl">
              2 lata doświadczenia na projektach w Niemczech.
              <br />
              Gwarantuję precyzję, porządek i bezpieczeństwo wg norm VDE.
            </p>

            <Button
              size="lg"
              onClick={() => scrollTo("contact")}
              className="cursor-pointer bg-yellow-500 text-black hover:bg-yellow-400 px-10 py-7 text-lg font-bold rounded-xl transition-all duration-300 hover:scale-105 shadow-lg shadow-yellow-500/20"
            >
              Zarezerwuj termin
            </Button>
          </div>
          <HeroStats />
        </div>
      </Section.Body>
    </Section>
  );
}
