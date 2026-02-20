export interface HeroAccentTextProps {
  /** Text displayed with accent styling (border-left) */
  children: React.ReactNode;
  /** Optional Tailwind class overrides */
  className?: string;
}

export interface HeroDescriptionProps {
  /** Paragraph text for hero section */
  children: React.ReactNode;
  /** Optional Tailwind class overrides */
  className?: string;
}

export interface HeroEyebrowProps {
  /** Small heading above the main heading, e.g., category */
  children: React.ReactNode;
  /** Optional Tailwind class overrides */
  className?: string;
}

export interface HeroHeadingProps {
  /** Text or elements displayed as main hero heading */
  children: React.ReactNode;
  /** Optional Tailwind class overrides */
  className?: string;
}

export interface HeroImageProps {
  /**
   * Path to the desktop version of the image.
   * Should be optimized (e.g., WebP/AVIF).
   */
  desktopSrc: string;

  /**
   * Path to the mobile version of the image.
   * Typically smaller file size.
   */
  mobileSrc: string;

  /**
   * Alternative text for accessibility and SEO.
   * Should describe the image meaningfully.
   */
  alt: string;

  /**
   * Whether the image should be preloaded with high priority.
   * Use only for above-the-fold content.
   * @default false
   */
  priority?: boolean;

  /**
   * Tailwind opacity classes applied to the image.
   * @default "opacity-60 md:opacity-70"
   */
  opacityClassName?: string;

  /**
   * Tailwind breakpoint key used to switch between mobile and desktop image.
   * Must match BREAKPOINTS config.
   * @default "md"
   */
  breakpoint?: "sm" | "md" | "lg" | "xl" | "2xl";
}

export interface HeroSubLabelProps {
  /** Text shown below the CTA button */
  text: string;
}

export interface HeroOverlayProps {
  /**
   * Overlay visual variant.
   * - "dark" → full dark overlay
   * - "gradient" → left gradient (desktop optimized)
   * - "none" → no overlay
   * @default "gradient"
   */
  variant?: "dark" | "gradient" | "none";
}