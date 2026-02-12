"use client";

interface HeroSubLabelProps {
  /** Text shown below the CTA button */
  text: string;
}

/**
 * Small subtext displayed under a CTA button.
 *
 * Pure UI component (atom), reusable anywhere.
 *
 * @example
 * <HeroSubLabel text="Darmowa wycena w 24h" />
 */
export const HeroSubLabel = ({ text }: HeroSubLabelProps) => (
  <p className="mt-3 text-xs text-zinc-500 text-center sm:text-left pl-1">
    {text}
  </p>
);