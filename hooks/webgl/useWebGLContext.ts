"use client";

import { useState, useEffect, RefObject } from "react";

/**
 * Initializes WebGL2 context safely.
 */
export const useWebGLContext = (canvasRef: RefObject<HTMLCanvasElement | null>) => {
  const [gl, setGl] = useState<WebGL2RenderingContext | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("webgl2", {
      antialias: true,
      alpha: true,
    }) as WebGL2RenderingContext | null;

    setGl(context);
  }, [canvasRef]);

  return gl;
};
