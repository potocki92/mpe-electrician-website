"use client";

import { useMemo } from "react";

/**
 * Returns optimized particle count based on device capabilities.
 *
 * - Reduces particles on low-end devices
 * - Adapts to screen size
 */
export const useAdaptiveParticleCount = (
  baseCount: number
): number => {
  return useMemo(() => {
    const width = window.innerWidth;

    if (width < 640) return Math.floor(baseCount * 0.4);
    if (width < 1024) return Math.floor(baseCount * 0.7);

    return baseCount;
  }, [baseCount]);
};