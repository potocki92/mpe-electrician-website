/**
 * Komponent `BrandSeparator`.
 *
 * Dekoracyjny separator pionowy pomiędzy elementami marki
 * (np. logo i tekstem).
 *
 * @returns Element JSX reprezentujący dekoracyjny separator pionowy.
 */
export const BrandSeparator = () => (
  <div
    className="h-8 w-[1.5px] bg-primary/30 group-hover:bg-primary/60 group-hover:scale-y-110 transition-all origin-center"
    aria-hidden="true"
  />
);
