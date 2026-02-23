"use client";

import { useMediaQuery } from "@/hooks/useMediaQuery";

/**
 * Zwraca informację, czy aktualny viewport jest mniejszy od podanego breakpointu.
 *
 * @param breakpoint - Granica szerokości (px). Domyślnie 768.
 * @returns `true`, gdy viewport jest mniejszy niż breakpoint.
 */
export const useIsMobile = (breakpoint: number = 768): boolean => {
  return useMediaQuery(`(max-width: ${breakpoint - 1}px)`);
};
