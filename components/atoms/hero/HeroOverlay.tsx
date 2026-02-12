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

/**
 * Overlay layer for hero backgrounds.
 *
 * Used to improve text readability on top of background images.
 *
 * @component
 *
 * @example
 * <HeroOverlay variant="dark" />
 */
export const HeroOverlay = ({
  variant = "gradient",
}: HeroOverlayProps) => {
  if (variant === "none") return null;

  const styles = {
    dark: "absolute inset-0 bg-black/60",
    gradient:
      "absolute inset-0 bg-black/60 md:bg-transparent md:bg-gradient-to-r md:from-black/80 md:to-transparent",
  };

  return <div className={styles[variant]} />;
};