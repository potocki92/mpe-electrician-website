import { cn } from "@/lib/utils";

import { HeroHeadingProps } from "./types";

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
      "text-[2.5rem] leading-[1.1] sm:text-5xl md:text-6xl lg:text-7xl",
      "font-black tracking-tight text-white mb-6",
      "drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)]",
      className,
    )}
  >
    {children}
  </h1>
);
