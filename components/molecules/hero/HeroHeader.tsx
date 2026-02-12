"use client";

import { HeroLocationBadge, HeroHeading, HeroAccentText } from "@/components/atoms/hero";
import { HERO_CONTENT } from "@/constants/hero";

interface HeroHeaderProps {
  /** Optional Tailwind class overrides */
  className?: string;
}

/**
 * HeroHeader molecule
 *
 * Renders the top part of the hero content including:
 * - Location badge
 * - Main heading with accent
 * - Accent text
 *
 * @example
 * <HeroHeader className="mb-6" />
 */
export const HeroHeader = ({ className = "" }: HeroHeaderProps) => {
  return (
    <div className={`space-y-6 ${className}`}>
      <HeroLocationBadge>{HERO_CONTENT.location}</HeroLocationBadge>
      <HeroHeading>
        {HERO_CONTENT.titleMain}
        <span className="block text-yellow-500 mt-2">
          {HERO_CONTENT.titleAccent}
        </span>
      </HeroHeading>
      <HeroAccentText>{HERO_CONTENT.descriptionMain}</HeroAccentText>
    </div>
  );
};