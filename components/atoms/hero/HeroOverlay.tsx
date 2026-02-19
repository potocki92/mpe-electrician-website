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
export const HeroOverlay = ({ variant = "gradient" }: HeroOverlayProps) => {
  if (variant === "none") return null;

  return (
    <>
      <div className="absolute inset-0 bg-linear-to-r from-zinc-950 via-zinc-950/80 to-transparent z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] z-10" />
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay z-10 bg-[url('/noise.svg')]" />
    </>
  );
};