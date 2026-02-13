"use client";

import { useEffect } from "react";

/**
 * Pauses animation when tab is hidden.
 */
export const useWebGLVisibility = (
  pause: () => void,
  resume: () => void
) => {
  useEffect(() => {
    const handler = () => {
      if (document.hidden) pause();
      else resume();
    };

    document.addEventListener("visibilitychange", handler);
    return () =>
      document.removeEventListener("visibilitychange", handler);
  }, [pause, resume]);
};