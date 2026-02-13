"use client";

import { useEffect } from "react";

/**
 * Resizes canvas to match window size
 * with devicePixelRatio support (retina scaling).
 *
 * @param canvas - Target canvas element
 */
export const useCanvasResize = (
  canvas: HTMLCanvasElement | null
) => {
  useEffect(() => {
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const { innerWidth, innerHeight } = window;

      canvas.width = innerWidth * dpr;
      canvas.height = innerHeight * dpr;

      canvas.style.width = `${innerWidth}px`;
      canvas.style.height = `${innerHeight}px`;

      ctx.setTransform(1, 0, 0, 1, 0, 0); // reset transform
      ctx.scale(dpr, dpr);
    };

    resize();

    let timeout: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(timeout);
      timeout = setTimeout(resize, 150);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [canvas]);
};