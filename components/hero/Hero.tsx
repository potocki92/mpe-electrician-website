"use client";
import { ChevronDown, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image"; // Komponent logo z poprzedniej odpowiedzi
import { HeroCanvas } from "./HeroCanvas";
import { Avatar } from "../avatar";
import { HeroStats } from "./HeroStats";

export function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <HeroCanvas />

      <picture>
        <source
          media="(min-width: 768px)"
          srcSet="/images/background_desktop.png"
        />
        <Image
          src="/images/background_mobile.png"
          alt="Tło"
          fill
          className="object-cover opacity-20 -z-10"
          priority
        />
      </picture>

      <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/30 blur-2xl rounded-full animate-pulse" />
            <div className="relative bg-card/50 backdrop-blur-xl border border-border/50 p-5 rounded-2xl shadow-2xl">
              <Zap className="w-14 h-14 text-primary" strokeWidth={1.5} />
            </div>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-foreground mb-6 text-balance">
          MPE Instalacje <span className="text-primary">Elektryczne</span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto mb-6 leading-relaxed text-pretty">
          Niemiecka Jakość w Twoim Domu
        </p>
        <p className="text-sm sm:text-base text-muted-foreground/80 max-w-2xl mx-auto mb-10 leading-relaxed">
          2 lata doświadczenia na projektach w Niemczech. Gwarantuję precyzję,
          porządek i bezpieczeństwo wg norm VDE.
        </p>

        <Button
          size="lg"
          onClick={() => scrollTo("contact")}
          className="cursor-pointer bg-yellow-500 text-black hover:bg-yellow-400 px-12 py-8 text-xl font-bold rounded-xl transition-all duration-300 hover:scale-105 shadow-lg shadow-yellow-500/20"
        >
          Zarezerwuj termin
        </Button>

        <HeroStats />
      </div>

      <button
        onClick={() => scrollTo("about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
      >
        <span className="text-xs uppercase tracking-widest">Przewiń w dół</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </button>
    </section>
  );
}
