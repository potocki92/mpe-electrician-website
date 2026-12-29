"use client";

import { useEffect, useRef, useState } from "react";

/**
 * useScrollReveal
 * ---------------------------------------------------------------------------
 * React hook that tracks the visibility of a DOM element in the viewport.
 * Useful for scroll-triggered animations, lazy-loading, or "reveal on scroll" effects.
 *
 * Performance Optimizations:
 * - Uses IntersectionObserver (efficient, avoids scroll event listeners)
 * - Updates state only on visibility changes
 * - Safe cleanup on unmount
 *
 * SSR-safe: hook returns a ref and `false` visibility on server-side rendering.
 *
 * @param {number} [threshold=0.1]
 * Value between 0 and 1 indicating the percentage of the element that
 * must be visible before `isVisible` becomes `true`.
 *
 * @param {string} [rootMargin="0px"]
 * Margin around the root. Can be used to trigger visibility before the element
 * fully enters the viewport.
 *
 * @returns {{ isVisible: boolean; ref: React.RefObject<HTMLElement | null> }}
 * - `isVisible`: `true` if element is visible in viewport according to threshold.
 * - `ref`: attach this to the element to observe.
 *
 * @example
 * ```tsx
 * const { isVisible, ref } = useScrollReveal(0.2, "0px 0px -50px 0px");
 *
 * return (
 *   <div
 *     ref={ref}
 *     className={`fade-in ${isVisible ? "visible" : ""}`}
 *   >
 *     Hello World
 *   </div>
 * );
 * ```
 *
 * @remarks
 * - Must be used in a client component (`"use client"`).
 * - Works for dynamic in/out visibility.
 * - For multiple elements, use separate refs or a wrapper hook.
 */
export const useScrollReveal = (
  threshold: number = 0.1,
  rootMargin: string = "0px"
): { isVisible: boolean; ref: React.RefObject<HTMLElement | null> } => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    // SSR safety
    if (typeof window === "undefined" || !ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold, rootMargin }
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return { isVisible, ref };
};
