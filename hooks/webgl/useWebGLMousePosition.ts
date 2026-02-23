"use client";

import { useEffect, useState } from "react";

/**
 * Śledzi pozycję myszy i mapuje ją do układu NDC WebGL (`-1..1`).
 */
export const useWebGLMousePosition = (): { x: number; y: number } => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    /**
     * Aktualizuje pozycję myszy w NDC.
     */
    const handleMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -((e.clientY / window.innerHeight) * 2 - 1),
      });
    };

    window.addEventListener("mousemove", handleMove);

    return () => {
      window.removeEventListener("mousemove", handleMove);
    };
  }, []);

  return mouse;
};
