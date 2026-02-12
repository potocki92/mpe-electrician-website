"use client";

import { BreakpointKey, BREAKPOINTS } from "@/lib/config/breakpoints";

import { useMediaQuery } from "./useMediaQuery";

/**
 * Hook for detecting Tailwind-style breakpoints.
 *
 * @param breakpoint - Tailwind breakpoint key (e.g., "md", "lg")
 * @param direction - "up" (min-width) or "down" (max-width)
 * @param debounceDelay - Optional debounce delay in ms
 * @returns Whether the breakpoint condition matches
 *
 * @example
 * const isMdUp = useBreakpoint("md"); // min-width: 768px
 * const isMdDown = useBreakpoint("md", "down");
 * const isLgUpDebounced = useBreakpoint("lg", "up", 150);
 */
export const useBreakpoint = (
  breakpoint: BreakpointKey,
  direction: "up" | "down" = "up",
  debounceDelay: number = 0
): boolean => {
  const value = BREAKPOINTS[breakpoint];

  const query =
    direction === "up"
      ? `(min-width: ${value}px)`
      : `(max-width: ${value - 1}px)`;

  return useMediaQuery(query, debounceDelay);
};
