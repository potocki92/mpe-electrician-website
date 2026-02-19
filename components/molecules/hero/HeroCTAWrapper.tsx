"use client";

import { HERO_CONTENT } from "@/constants/hero";
import { cn } from "@/lib/utils";

import { HeroCta } from "./HeroCTA";

interface HeroCTAWrapperProps {
  /** Optional Tailwind class overrides */
  className?: string;
}

/**
 * HeroCTAWrapper molecule
 *
 * Renders the call-to-action button and sublabel.
 *
 * @example
 * <HeroCTAWrapper className="mt-6" />
 */
export const HeroCTAWrapper = ({ className = "" }: HeroCTAWrapperProps) => {
  return (
    <div className={cn("w-full", className)}>
      <HeroCta
        label={HERO_CONTENT.ctaText}
        subLabel={HERO_CONTENT.ctaSubText}
      />
    </div>
  );
};