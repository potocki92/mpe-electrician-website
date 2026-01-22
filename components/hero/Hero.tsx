"use client";
import { ChevronDown } from "lucide-react";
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
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-12 backdrop-blur-sm">
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          <span className="text-sm text-primary font-medium">
            Standard niemiecki VDE
          </span>
        </div>

        <Avatar />

        <Button
          size="lg"
          onClick={() => scrollTo("contact")}
          className="mt-10 bg-yellow-500 text-black hover:bg-yellow-400 px-12 py-8 text-xl font-bold rounded-xl transition-all duration-300 hover:scale-105 shadow-lg shadow-yellow-500/20"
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
