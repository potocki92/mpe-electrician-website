"use client";

import { HeroHeader } from "./HeroHeader";
import { HeroSubContent } from "./HeroSubContent";
import { HeroCTAWrapper } from "./HeroCTAWrapper";

interface HeroContentProps {
  /** Optional Tailwind class overrides */
  className?: string;
}

/**
 * HeroContent molecule
 *
 * Composes the hero section content:
 * - Header (location, heading, accent)
 * - SubContent (eyebrow, description)
 * - CTA wrapper (button + sublabel)
 *
 * @example
 * <HeroContent className="max-w-3xl mx-auto" />
 */
export const HeroContent = ({ className = "" }: HeroContentProps) => {
  return (
    <header className={`max-w-3xl w-full flex flex-col items-start text-left gap-8 md:gap-10 ${className}`}>
      <HeroHeader />
      <div className="space-y-6 max-w-xl">
        <HeroSubContent />
      </div>
      <HeroCTAWrapper />
    </header>
  );
};