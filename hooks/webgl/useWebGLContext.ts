"use client";

import { RefObject, useEffect, useState } from "react";

/**
 * Inicjalizuje i zwraca kontekst WebGL2 dla przekazanego elementu canvas.
 */
export const useWebGLContext = (
  canvasRef: RefObject<HTMLCanvasElement | null>,
): WebGL2RenderingContext | null => {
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
