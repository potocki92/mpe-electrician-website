"use client";

import { useEffect, useState } from "react";

/**
 * Initializes WebGL2 context safely.
 */
export const useWebGLContext = (
  canvas: HTMLCanvasElement | null
) => {
  const [gl, setGl] = useState<WebGL2RenderingContext | null>(null);

  useEffect(() => {
    if (!canvas) return;

    const context = canvas.getContext("webgl2", {
      antialias: true,
      alpha: true,
    }) as WebGL2RenderingContext | null;

    setGl(context);
  }, [canvas]);

  return gl;
};