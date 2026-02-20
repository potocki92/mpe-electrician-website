"use client";

import Image from "next/image";

import { useBreakpoint } from "@/hooks/useBreakpoint";

import { HeroImageProps } from "./types";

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

  const breakpointMatches = useBreakpoint(breakpoint, "up");

  // Wybieramy obraz dopiero po hydratacji
  const src = breakpointMatches ? desktopSrc : mobileSrc;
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
