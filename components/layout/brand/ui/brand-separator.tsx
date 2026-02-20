/**
 * BrandSeparator Component
 *
 * Decorative vertical separator used between brand-related elements
 * (e.g. logo and brand name in navigation or footer).
 *
 * Features:
 * - Thin vertical line styled with Tailwind utilities.
 * - Subtle hover interaction via `group-hover`:
 *   - Increases opacity
 *   - Slightly scales vertically
 * - Smooth transition animation.
 * - Marked as decorative via `aria-hidden="true"` for accessibility.
 *
 * Example usage:
 * ```tsx
 * <div className="group flex items-center gap-3">
 *   <BrandLogo />
 *   <BrandSeparator />
 *   <BrandName />
 * </div>
 * ```
 *
 * @returns JSX element representing a decorative vertical separator
 */
export const BrandSeparator = () => (
  <div
    className="h-8 w-[1.5px] bg-primary/30 group-hover:bg-primary/60 group-hover:scale-y-110 transition-all origin-center"
    aria-hidden="true"
  />
);