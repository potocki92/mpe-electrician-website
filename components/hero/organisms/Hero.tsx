"use client";

import { Section } from "@/components/section/Section";
import { HeroBackground, HeroCanvas } from "@/components/hero/atoms";
import { HeroStats } from "./HeroStats";
import { HeroContent } from "@/components/hero/molecules";

export const Hero = () => {
  const handleScrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Section className="relative w-screen min-h-100dvh flex items-center overflow-hidden">
      <Section.Body className="px-0 z-10 w-full flex items-center">
        <HeroCanvas />
        <HeroBackground />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-start sm:pt-20">
          <HeroContent onActionClick={handleScrollToContact} />

          <div className="w-full mt-12 md:mt-8">
            <HeroStats />
          </div>
        </div>
      </Section.Body>
    </Section>
  );
};
