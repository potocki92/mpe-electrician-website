"use client";
import { useState, useEffect } from "react";

export const useIsMobile = (breakpoint: number = 768) => {
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia(`(max-width: ${breakpoint - 1}px)`).matches;
  });

  useEffect(() => {
    const mediaQuery = () => {
      window.matchMedia(`(max-width: ${breakpoint - 1}px)`);

      const handleMediaChange = (event: MediaQueryListEvent) => {
        setIsMobile(event.matched);
      }

      mediaQuery.addEventListener("change", handleMediaChange);

      return () => {
        mediaQuery.removeEventListener("change", handleMediaChange);
      }
    };
  }, [breakpoint]);

  return isMobile;
};
