"use client";

import { useEffect, useState } from "react";

/**
 * Returns optimized particle count based on device capabilities.
 *
 * - Handles SSR safely
 */
export const useAdaptiveParticleCount = (baseCount: number): number => {
  const [count, setCount] = useState(baseCount);

  useEffect(() => {
    // Nie działa w SSR, tylko w przeglądarce
    const updateCount = () => {
      const width = window.innerWidth;

      if (width < 640) setCount(Math.floor(baseCount * 0.4));
      else if (width < 1024) setCount(Math.floor(baseCount * 0.7));
      else setCount(baseCount);
    };

    updateCount();

    window.addEventListener("resize", updateCount);
    return () => window.removeEventListener("resize", updateCount);
  }, [baseCount]);

  return count;
};
