import {
  HeroLocationBadge,
  HeroHeading,
  HeroAccentText,
} from "@/components/atoms/hero";
import { HERO_CONTENT } from "@/constants/hero";

import { HeroHeaderProps } from "./types";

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
        <span className="block text-transparent bg-clip-text bg-linear-to-b from-yellow-400 to-yellow-600 filter drop-shadow-[0_0_20px_rgba(234,179,8,0.3)]">
          {HERO_CONTENT.titleAccent}
        </span>
      </HeroHeading>
      <HeroAccentText>{HERO_CONTENT.descriptionMain}</HeroAccentText>
    </div>
  );
};
