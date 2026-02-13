"use client";

import { useEffect, RefObject } from "react";

/**
 * Handles canvas resizing with DPR scaling.
 */
export const useWebGLResize = (
  canvasRef: RefObject<HTMLCanvasElement | null>,
  gl: WebGL2RenderingContext | null
) => {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !gl) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;

      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;

      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;

      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener("resize", resize);

    return () => window.removeEventListener("resize", resize);
  }, [canvasRef, gl]);
};
