/**
 * BrandText Component
 *
 * Textual representation of the brand name displayed
 * alongside the logo in navigation or footer sections.
 *
 * Features:
 * - Two-line stacked layout (vertical alignment).
 * - Upper label styled as subtle descriptor.
 * - Lower label emphasized as primary brand name.
 * - Uses Tailwind typography utilities for tight spacing and uppercase styling.
 *
 * Example usage:
 * ```tsx
 * <div className="flex items-center gap-3">
 *   <BrandLogo />
 *   <BrandSeparator />
 *   <BrandText />
 * </div>
 * ```
 *
 * @returns JSX element representing the stacked brand text
 */
export const BrandText = () => (
  <div className="flex flex-col justify-center leading-none tracking-tight">
    <span className="text-[10px] font-bold uppercase text-muted-foreground/90">
      Instalacje
    </span>
    <span className="text-[13px] font-black uppercase text-primary">
      Elektryczne
    </span>
  </div>
);