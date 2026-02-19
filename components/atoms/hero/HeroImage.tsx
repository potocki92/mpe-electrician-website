"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { useBreakpoint } from "@/hooks/useBreakpoint";

export interface HeroImageProps {
  /**
   * Path to the desktop version of the image.
   * Should be optimized (e.g., WebP/AVIF).
   */
  desktopSrc: string;

  /**
   * Path to the mobile version of the image.
   * Typically smaller file size.
   */
  mobileSrc: string;

  /**
   * Alternative text for accessibility and SEO.
   * Should describe the image meaningfully.
   */
  alt: string;

  /**
   * Whether the image should be preloaded with high priority.
   * Use only for above-the-fold content.
   * @default false
   */
  priority?: boolean;

  /**
   * Tailwind opacity classes applied to the image.
   * @default "opacity-60 md:opacity-70"
   */
  opacityClassName?: string;

  /**
   * Tailwind breakpoint key used to switch between mobile and desktop image.
   * Must match BREAKPOINTS config.
   * @default "md"
   */
  breakpoint?: "sm" | "md" | "lg" | "xl" | "2xl";
}

/**
 * Responsive hero image component that switches between
 * mobile and desktop image sources based on Tailwind breakpoints.
 *
 * Uses `useBreakpoint` internally to stay consistent
 * with global Tailwind configuration.
 *
 * ⚠️ Note:
 * This component is client-side because it relies on `matchMedia`.
 * For maximum performance and zero hydration shift,
 * consider using a single optimized image with the `sizes` attribute instead.
 *
 * @component
 *
 * @example
 * <HeroImage
 *   desktopSrc="/images/hero-desktop.webp"
 *   mobileSrc="/images/hero-mobile.webp"
 *   alt="Professional electrician in Jelenia Góra"
 *   priority
 * />
 */
export const HeroImage = ({
  desktopSrc,
  mobileSrc,
  alt,
  priority = false,
  opacityClassName = "opacity-60 md:opacity-70",
  breakpoint = "md",
}: HeroImageProps) => {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const breakpointMatches = useBreakpoint(breakpoint, "up");

  // Wybieramy obraz dopiero po hydratacji
  const src = hydrated && breakpointMatches ? desktopSrc : mobileSrc;

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="100vw"
      className={`object-cover ${opacityClassName}`}
      priority={priority}
    />
  );
};
