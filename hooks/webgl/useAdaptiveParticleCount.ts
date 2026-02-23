"use client";

import { useEffect, useState } from "react";

/**
 * Dobiera liczbę cząsteczek do szerokości ekranu, aby zachować płynność animacji.
 *
 * @param baseCount - Bazowa liczba cząsteczek dla desktopu.
 * @returns Adaptacyjna liczba cząsteczek.
 */
export const useAdaptiveParticleCount = (baseCount: number): number => {
  const [count, setCount] = useState(baseCount);

  useEffect(() => {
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
