"use client";

interface HeroEyebrowProps {
  /** Small heading above the main heading, e.g., category */
  children: React.ReactNode;
  /** Optional Tailwind class overrides */
  className?: string;
}

/**
 * HeroEyebrow atom
 *
 * Renders a small uppercase heading above the hero title.
 *
 * @example
 * <HeroEyebrow>Usługi Elektryczne</HeroEyebrow>
 */
export const HeroEyebrow = ({ children, className = "" }: HeroEyebrowProps) => (
  <p className={`text-xs md:text-sm text-yellow-500 font-bold uppercase tracking-[0.2em] opacity-90 ${className}`}>
    {children}
  </p>
);