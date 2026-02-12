"use client";

import { HeroBackground } from "@/components/molecules/hero";
import { ParticlesBackground } from "@/components/particlesBackground";
import { HeroContent } from "@/components/molecules/hero";
import { HeroStats } from "./HeroStats";
import { Section } from "@/components/section/Section";

interface HeroProps {
  /** Optional Tailwind class overrides for the Hero wrapper */
  className?: string;
}

/**
 * Hero organism
 *
 * Renders the full hero section, composed of:
 * - Backgrounds (static + particle/WebGL effects)
 * - Hero content (heading, description, CTA)
 * - Statistics section
 *
 * @example
 * <Hero className="min-h-screen" />
 */
export const Hero = ({ className = "" }: HeroProps) => {
  return (
    <Section className={`relative w-screen min-h-100dvh flex items-center overflow-hidden ${className}`}>
      <Section.Body className="px-0 z-10 w-full flex items-center">
        {/* Particle / WebGL background */}
        <ParticlesBackground />
        {/* Fallback or static background */}
        <HeroBackground />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-start sm:pt-20">
          <HeroContent />
          <div className="w-full">
            <HeroStats />
          </div>
        </div>
      </Section.Body>
    </Section>
  );
};