"use client";

import { useRef } from "react";
import { useWebGLContext } from "@/hooks/webgl/useWebGLContext";
import { useWebGLResize } from "@/hooks/webgl/useWebGLResize";
import { useWebGLProgram } from "@/hooks/webgl/useWebGLProgram";
import { useParticlesRenderer } from "@/hooks/webgl/useParticlesRenderer";
import { useAdaptiveParticleCount } from "@/hooks/webgl/useAdaptiveParticleCount";
import { useWebGLMousePosition } from "@/hooks/webgl/useWebGLMousePosition";

/**
 * Universal GPU-accelerated particles background.
 *
 * Can be used in:
 * - Hero sections
 * - Layout backgrounds
 * - Landing pages
 * - Modals
 *
 * @example
 * <ParticlesBackground
 *   baseCount={200}
 *   color={[1, 0.8, 0.2]}
 *   speed={0.3}
 * />
 */
export const ParticlesBackground = ({
  baseCount = 200,
  color = [1, 0.8, 0.2],
  speed = 0.3,
  className = "absolute inset-0 -z-10",
}: {
  baseCount?: number;
  color?: [number, number, number];
  speed?: number;
  className?: string;
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const gl = useWebGLContext(canvasRef.current);
  useWebGLResize(canvasRef.current, gl);

  const program = useWebGLProgram(gl);
  const mouse = useWebGLMousePosition();
  const count = useAdaptiveParticleCount(baseCount);

  useParticlesRenderer(gl, program, count, color, speed, mouse);

  return <canvas ref={canvasRef} className={className} />;
};