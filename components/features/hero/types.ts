import { MouseEventHandler } from "react";

import { BreakpointKey } from "@/lib/config/breakpoints";

export interface HeroBackgroundProps {
  /** Desktop background image source */
  desktopSrc: string;

  /** Mobile background image source */
  mobileSrc: string;

  /** Accessible alt text */
  alt: string;

  /**
   * Overlay visual variant
   * @default "gradient"
   */
  overlayVariant?: "dark" | "gradient" | "none";

  /**
   * Preload image with high priority
   * @default true
   */
  priority?: boolean;

  /**
   * Breakpoint at which desktop image is used
   * @default "md"
   */
  breakpoint?: BreakpointKey;
}
export interface BaseClassProps {
  /** Optional Tailwind class overrides */
  className?: string;
}
export interface HeroContentProps extends BaseClassProps {}
export interface HeroHeaderProps extends BaseClassProps {}
export interface HeroSubContentProps extends BaseClassProps {}

export interface HeroCtaProps {
  /** Main CTA label */
  label: string;
  /** Subtext displayed under the button */
  subLabel: string;
}

export interface HeroButtonProps {
  /** Text displayed inside the button */
  label: string;
  /** Click handler function */
  onClick?: MouseEventHandler<HTMLButtonElement>;
  className?: string;
}

export interface HeroStatItemProps {
  /** Icon image URL/path */
  icon: string;
  /** Main value displayed (e.g., "24/7") */
  value: string;
  /** Label displayed under the value */
  label: string;
  /** Optional Tailwind class overrides */
  className?: string;
}

export interface HeroCTAWrapperProps {
  /** Optional Tailwind class overrides */
  className?: string;
}

export interface HeroProps {
  /** Optional Tailwind class overrides for the Hero wrapper */
  className?: string;
}

export interface HeroStatsProps {
  /** Optional Tailwind class overrides for stats container */
  className?: string;
}
