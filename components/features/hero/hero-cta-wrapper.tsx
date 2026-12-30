import { HERO_CONTENT } from "@/components/features/hero/constants/hero";
import { cn } from "@/lib/utils";

import { HeroCta } from "./hero-cta";
import { HeroCTAWrapperProps } from "./types";

/**
 * HeroCTAWrapper molecule
 *
 * Renders the call-to-action button and sublabel.
 *
 * @example
 * <HeroCTAWrapper className="mt-6" />
 */
export const HeroCTAWrapper = ({ className = "" }: HeroCTAWrapperProps) => {
  return (
    <div id="hero-quote" className={cn("w-full", className)}>
      <HeroCta
        label={HERO_CONTENT.ctaText}
        subLabel={HERO_CONTENT.ctaSubText}
      />
    </div>
  );
};
