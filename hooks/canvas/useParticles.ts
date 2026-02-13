"use client";

import { useCallback, useRef } from "react";

export interface ParticleOptions {
  count?: number;
  speed?: number;
  connectionDistance?: number;
  particleColor?: string;
  lineColor?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

/**
 * Initializes and manages particle simulation logic.
 *
 * @param canvas - Target canvas element
 * @param mouse - Mouse position object
 * @param options - Particle configuration
 * @returns draw function for animation loop
 */
export const useParticles = (
  canvas: HTMLCanvasElement | null,
  mouse: { x: number; y: number },
  options: ParticleOptions = {}
) => {
  const particlesRef = useRef<Particle[]>([]);

  const {
    count = 60,
    speed = 0.5,
    connectionDistance = 120,
    particleColor = "rgba(251,191,36,0.5)",
    lineColor = "rgba(251,191,36,0.15)",
  } = options;

  if (canvas && particlesRef.current.length === 0) {
    particlesRef.current = Array.from({ length: count }).map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * speed,
      vy: (Math.random() - 0.5) * speed,
    }));
  }

  return useCallback(() => {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const particles = particlesRef.current;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > window.innerWidth) p.vx *= -1;
      if (p.y < 0 || p.y > window.innerHeight) p.vy *= -1;

      const dxMouse = p.x - mouse.x;
      const dyMouse = p.y - mouse.y;
      const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);

      if (distMouse < 100) {
        p.x += dxMouse * 0.02;
        p.y += dyMouse * 0.02;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = particleColor;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < connectionDistance) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = lineColor;
          ctx.stroke();
        }
      }
    }
  }, [canvas, mouse, connectionDistance, particleColor, lineColor]);
};