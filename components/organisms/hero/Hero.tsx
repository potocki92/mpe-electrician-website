"use client";

import { HeroStats } from "@/components/hero/organisms";
import { HeroBackground, HeroContent } from "@/components/molecules/hero";
import { ParticlesBackground } from "@/components/particlesBackground";
import { Section } from "@/components/section";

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
    <Section
      className={`relative w-screen min-h-100dvh flex items-center overflow-hidden ${className}`}
    >
      <Section.Body className="px-0 z-10 w-full flex items-center">
        {/* <ParticlesBackground /> */}
        <HeroBackground
          desktopSrc="/images/hero-tools-bg.webp"
          mobileSrc="/images/hero-tools-bg-mobile.webp"
          alt=""
        />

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
