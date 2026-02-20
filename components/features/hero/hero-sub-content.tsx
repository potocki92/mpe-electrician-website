import { HERO_CONTENT } from "@/components/features/hero/constants/hero";

import { HeroSubContentProps } from "./types";
import { HeroDescription, HeroEyebrow } from "./ui";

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
