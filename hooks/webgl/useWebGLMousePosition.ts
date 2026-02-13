"use client";

import { useEffect, useState } from "react";

/**
 * Hook for tracking the mouse position in WebGL normalized device coordinates (NDC).
 *
 * WebGL NDC coordinates range:
 * - X: -1 (left) to 1 (right)
 * - Y: -1 (bottom) to 1 (top)
 *
 * Useful for interactive particle systems or shaders that respond to mouse movement.
 *
 * @returns {{ x: number, y: number }} - Mouse position in WebGL coordinates
 *
 * @example
 * const mouse = useWebGLMousePosition();
 * 
 * // Pass to shader uniform
 * gl.uniform2fv(uMouseLocation, [mouse.x, mouse.y]);
 *
 * @remarks
 * - Automatically updates on `mousemove`
 * - Automatically cleans up the event listener on unmount
 * - Coordinates are already scaled for WebGL (-1 to 1)
 */
export const useWebGLMousePosition = () => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    /**
     * Handles mousemove and converts pixel coordinates to WebGL NDC.
     * @param e MouseEvent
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