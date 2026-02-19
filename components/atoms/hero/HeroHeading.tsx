import { cn } from "@/lib/utils";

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
    className={cn(
      "text-[2.5rem] leading-[1.1] sm:text-5xl md:text-6xl lg:text-8xl",
      "font-black tracking-tight text-white mb-6",
      "drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)]",
      className,
    )}
  >
    {children}
  </h1>
);
