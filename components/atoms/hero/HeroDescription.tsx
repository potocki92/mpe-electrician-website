"use client";

interface HeroDescriptionProps {
  /** Paragraph text for hero section */
  children: React.ReactNode;
  /** Optional Tailwind class overrides */
  className?: string;
}

/**
 * HeroDescription atom
 *
 * Renders a descriptive paragraph in the hero section.
 *
 * @example
 * <HeroDescription>Oferujemy instalacje elektryczne na najwyższym poziomie.</HeroDescription>
 */
export const HeroDescription = ({ children, className = "" }: HeroDescriptionProps) => (
  <p className={`text-sm md:text-lg text-zinc-300 font-normal leading-relaxed max-w-lg ${className}`}>
    {children}
  </p>
);