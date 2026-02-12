"use client";

import { HeroImage } from "@/components/atoms/HeroImage";
import { HeroOverlay } from "@/components/atoms/HeroOverlay";
import type { BreakpointKey } from "@/lib/config/breakpoints";

export interface HeroBackgroundProps {
  /** Desktop background image source */
  desktopSrc: string;

  /** Mobile background image source */
  mobileSrc: string;

  /** Accessible alt text */
  alt: string;

  /**
   * Overlay visual variant
   * @default "gradient"
   */
  overlayVariant?: "dark" | "gradient" | "none";

  /**
   * Preload image with high priority
   * @default true
   */
  priority?: boolean;

  /**
   * Breakpoint at which desktop image is used
   * @default "md"
   */
  breakpoint?: BreakpointKey;
}

/**
 * Hero background organism component.
 *
 * Combines:
 * - Responsive image
 * - Overlay layer
 * - Absolute positioning
 *
 * Designed for full-width hero sections.
 *
 * @component
 *
 * @example
 * <HeroBackground
 *   desktopSrc="/images/hero-tools-bg.webp"
 *   mobileSrc="/images/hero-tools-bg-mobile.webp"
 *   alt="Profesjonalny elektryk Jelenia Góra"
 * />
 */
export const HeroBackground = ({
  desktopSrc,
  mobileSrc,
  alt,
  overlayVariant = "gradient",
  priority = true,
  breakpoint = "md",
}: HeroBackgroundProps) => {
  return (
    <div className="absolute inset-0 -z-10 bg-zinc-900">
      <HeroImage
        desktopSrc={desktopSrc}
        mobileSrc={mobileSrc}
        alt={alt}
        priority={priority}
        breakpoint={breakpoint}
      />
      <HeroOverlay variant={overlayVariant} />
    </div>
  );
};