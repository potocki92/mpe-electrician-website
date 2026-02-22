"use client";

import { useMediaQuery } from "@/hooks/useMediaQuery";

export const useIsMobile = (breakpoint: number = 768) => {
  return useMediaQuery(`(max-width: ${breakpoint - 1}px)`);
};
