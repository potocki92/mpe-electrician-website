"use client";

interface HeroAccentTextProps {
  /** Text displayed with accent styling (border-left) */
  children: React.ReactNode;
  /** Optional Tailwind class overrides */
  className?: string;
}

/**
 * HeroAccentText atom
 *
 * Renders accent text with left border, often used for highlights or quotes.
 *
 * @example
 * <HeroAccentText>24/7 Dostępność</HeroAccentText>
 */
export const HeroAccentText = ({ children, className = "" }: HeroAccentTextProps) => (
  <div className={`border-l-4 border-yellow-500 pl-4 md:pl-6 ml-1 ${className}`}>
    <p className="text-xs md:text-xl text-white/90 font-medium leading-relaxed">{children}</p>
  </div>
);