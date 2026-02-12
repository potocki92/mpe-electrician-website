# WebGL Particle Hooks

Collection of reusable React hooks for building GPU-accelerated particle systems using WebGL/WebGL2.

## Overview

These hooks provide modular building blocks for ultra-performant particle effects in React:

- `useWebGLContext` – Initializes a WebGL2 context safely.
- `useWebGLResize` – Handles retina scaling and canvas resize.
- `useWebGLMousePosition` – Tracks mouse position in WebGL normalized coordinates (-1 to 1).
- `useAdaptiveParticleCount` – Adjusts particle count based on screen size and device.
- `useWebGLProgram` – Compiles and links shaders for particle effects.
- `useParticlesRenderer` – Runs the GPU particle rendering loop.
- `useWebGLVisibility` – Pauses/resumes animation on tab visibility change.

## Usage Example

```tsx
import { useRef } from "react";
import { useWebGLContext, useWebGLResize, useWebGLProgram, useParticlesRenderer, useWebGLMousePosition, useAdaptiveParticleCount } from "@/hooks/webgl";

export const ParticlesBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gl = useWebGLContext(canvasRef.current);
  useWebGLResize(canvasRef.current, gl);

  const program = useWebGLProgram(gl);
  const mouse = useWebGLMousePosition();
  const count = useAdaptiveParticleCount(200);

  useParticlesRenderer(gl, program, count, [1, 0.8, 0.2], 0.3, mouse);

  return <canvas ref={canvasRef} className="absolute inset-0 -z-10" />;
  ```

## Features

```
	•	GPU-powered particles (WebGL2)
	•	Glow effects via fragment shader
	•	Mouse interactivity
	•	Adaptive particle count
	•	Retina support
	•	Pause animation when hidden
	•	Modular, production-ready
    ```