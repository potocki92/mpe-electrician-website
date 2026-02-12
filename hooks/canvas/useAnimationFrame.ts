"use client";

import { useEffect, useRef } from "react";

/**
 * Runs a callback inside requestAnimationFrame loop.
 *
 * @param callback - Function executed every frame
 */
export const useAnimationFrame = (
  callback: () => void
) => {
  const frameRef = useRef<number>();

  useEffect(() => {
    const loop = () => {
      callback();
      frameRef.current = requestAnimationFrame(loop);
    };

    frameRef.current = requestAnimationFrame(loop);

    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [callback]);
};