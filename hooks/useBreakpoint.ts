"use client";

import { useMemo } from "react";

import { BreakpointKey, BREAKPOINTS } from "@/lib/config/breakpoints";

import { useMediaQuery } from "./useMediaQuery";

/**
 * Hook do wykrywania breakpointów zgodnych z konfiguracją Tailwind.
 * Bezpieczny dla SSR, zoptymalizowany pod kątem React 18+.
 *
 * @param breakpoint - Klucz breakpointu (np. "md", "lg")
 * @param direction - "up" (min-width) lub "down" (max-width)
 * @returns boolean - Czy warunek jest spełniony
 *
 * @example
 * const isDesktop = useBreakpoint("md");
 * const isMobile = useBreakpoint("sm", "down");
 */
export const useBreakpoint = (
  breakpoint: BreakpointKey,
  direction: "up" | "down" = "up"
): boolean => {
  const value = BREAKPOINTS[breakpoint];

  // Memoizujemy query, aby uniknąć zbędnych re-subskrypcji w useMediaQuery
  const query = useMemo(() => {
    return direction === "up"
      ? `(min-width: ${value}px)`
      : `(max-width: ${value - 1}px)`;
  }, [value, direction]);

  return useMediaQuery(query);
};