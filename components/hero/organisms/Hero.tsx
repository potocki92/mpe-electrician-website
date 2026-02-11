"use client";

import { HeroBackground, HeroCanvas } from "@/components/hero/atoms";
import { HeroContent } from "@/components/hero/molecules";
import { Section } from "@/components/section/Section";

import { HeroStats } from "./HeroStats";

export const Hero = () => {
  return (
    <>
      <Section
        className="relative w-screen min-h-100dvh flex items-center overflow-hidden"
      >
        <Section.Body className="px-0 z-10 w-full flex items-center">
          <HeroCanvas />
          <HeroBackground />

          <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-start sm:pt-20">
            <HeroContent />

            <div className="w-full">
              <HeroStats />
            </div>
          </div>
        </Section.Body>
      </Section>
    </>
  );
};
