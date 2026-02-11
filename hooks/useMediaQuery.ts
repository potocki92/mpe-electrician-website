"use client";

import { useEffect, useState } from "react";
import { debounce } from "../utils/debounce";

/**
 * React hook that subscribes to a CSS media query.
 * Supports optional debouncing for change events.
 *
 * @param query - Valid CSS media query string
 * @param debounceDelay - Optional debounce delay in ms
 * @returns Whether the media query currently matches
 *
 * @example
 * const isDark = useMediaQuery("(prefers-color-scheme: dark)");
 * const isWide = useMediaQuery("(min-width: 1200px)", 200);
 */
export const useMediaQuery = (
  query: string,
  debounceDelay: number = 0
): boolean => {
  const [matches, setMatches] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia(query);

    const handler = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    const debouncedHandler =
      debounceDelay > 0 ? debounce(handler, debounceDelay) : handler;

    setMatches(mediaQuery.matches);

    mediaQuery.addEventListener("change", debouncedHandler);

    return () => {
      mediaQuery.removeEventListener("change", debouncedHandler);
    };
  }, [query, debounceDelay]);

  return matches;
};
