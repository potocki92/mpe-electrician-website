"use client";

interface HeroHeadingProps {
  /** Text or elements displayed as main hero heading */
  children: React.ReactNode;
  /** Optional Tailwind class overrides */
  className?: string;
}

/**
 * HeroHeading atom
 *
 * Renders the main hero heading with responsive font sizes and drop shadow.
 *
 * @example
 * <HeroHeading>Profesjonalny Elektryk</HeroHeading>
 */
export const HeroHeading = ({ children, className = "" }: HeroHeadingProps) => (
  <h1
    className={`text-[2rem] leading-[1.1] xs:text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 drop-shadow-md ${className}`}
  >
    {children}
  </h1>
);