"use client";

import { useRef } from "react";

import { useAdaptiveParticleCount } from "@/hooks/webgl/useAdaptiveParticleCount";
import { useParticlesRenderer } from "@/hooks/webgl/useParticlesRenderer";
import { useWebGLContext } from "@/hooks/webgl/useWebGLContext";
import { useWebGLMousePosition } from "@/hooks/webgl/useWebGLMousePosition";
import { useWebGLProgram } from "@/hooks/webgl/useWebGLProgram";
import { useWebGLResize } from "@/hooks/webgl/useWebGLResize";

interface ParticlesBackgroundProps {
  baseCount?: number;
  color?: [number, number, number];
  speed?: number;
  className?: string;
}

export const ParticlesBackground = ({
  baseCount = 200,
  color = [1, 0.8, 0.2],
  speed = 0.3,
  className = "absolute inset-0 z-10",
}: ParticlesBackgroundProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const gl = useWebGLContext(canvasRef);
  useWebGLResize(canvasRef, gl);

  const program = useWebGLProgram(gl);
  const mouse = useWebGLMousePosition();
  const count = useAdaptiveParticleCount(baseCount);

  useParticlesRenderer(gl, program, count, color, speed, mouse);

  return <canvas ref={canvasRef} className={className} />;
};
