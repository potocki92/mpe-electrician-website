"use client";

import { HeroEyebrow, HeroDescription } from "@/components/atoms/hero";
import { HERO_CONTENT } from "@/constants/hero";

interface HeroSubContentProps {
  /** Optional Tailwind class overrides */
  className?: string;
}

/**
 * HeroSubContent molecule
 *
 * Renders the secondary part of hero content including:
 * - Eyebrow / badge text
 * - Description text
 *
 * @example
 * <HeroSubContent className="space-y-3" />
 */
export const HeroSubContent = ({ className = "" }: HeroSubContentProps) => {
  return (
    <div className={`space-y-3 ${className}`}>
      <HeroEyebrow>{HERO_CONTENT.badgeText}</HeroEyebrow>
      <HeroDescription>{HERO_CONTENT.descriptionSub}</HeroDescription>
    </div>
  );
};