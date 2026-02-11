"use client";

import { useEffect, useRef, useState } from "react";

/**
 * useScrollPosition
 * ---------------------------------------------------------------------------
 * React hook that tracks whether the window scroll position exceeds
 * a given vertical threshold.
 *
 * Designed for high-performance UI scenarios such as:
 * - Sticky headers
 * - Navbar background transitions
 * - Scroll-based animations
 * - CTA visibility toggling
 *
 * Performance Optimizations:
 * - Uses `requestAnimationFrame` to throttle scroll updates
 * - Uses passive event listener for better scroll performance
 * - Prevents unnecessary state updates
 *
 * @param {number} [threshold=20]
 * Vertical scroll distance in pixels after which the hook returns `true`.
 *
 * @returns {boolean}
 * Returns `true` when `window.scrollY` is greater than the threshold,
 * otherwise `false`.
 *
 * @example
 * ```tsx
 * const isScrolled = useScrollPosition(100);
 *
 * return (
 *   <header className={isScrolled ? "scrolled" : ""}>
 *     My Navbar
 *   </header>
 * );
 * ```
 *
 * @remarks
 * - Must be used in a client component (`"use client"`).
 * - Safe for Next.js App Router.
 * - Does not work in SSR-only environments.
 *
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Window/scrollY
 */
export const useScrollPosition = (threshold: number = 20): boolean => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const ticking = useRef<boolean>(false);

  useEffect(() => {
    const updateScrollState = (): void => {
      const shouldBeScrolled = window.scrollY > threshold;

      setIsScrolled(prev =>
        prev !== shouldBeScrolled ? shouldBeScrolled : prev
      );

      ticking.current = false;
    };

    const handleScroll = (): void => {
      if (!ticking.current) {
        window.requestAnimationFrame(updateScrollState);
        ticking.current = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // Initial check on mount
    updateScrollState();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [threshold]);

  return isScrolled;
};
