# Canvas Particle Hooks

Collection of reusable React hooks for building 2D canvas particle systems.

## Overview

These hooks allow you to build performant, interactive particle animations on HTML5 canvas with React:

- `useCanvasResize` – Resize canvas dynamically with devicePixelRatio support.
- `useAnimationFrame` – A reusable hook to run a callback on every animation frame.
- `useMousePosition` – Tracks mouse coordinates for particle interactions.
- `useParticles` – Particle physics and drawing logic for 2D canvas.
- `useWebGLVisibility` – Pauses animation when tab is hidden.

## Usage Example

```tsx
import { useRef } from "react";
import { useCanvasResize, useAnimationFrame, useMousePosition, useParticles } from "@/hooks/canvas";

export const HeroCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useMousePosition();
  const draw = useParticles(canvasRef.current, mouse, { count: 70 });

  useCanvasResize(canvasRef.current);
  useAnimationFrame(draw);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />;
};
```

## Features

```
	•	Supports mouse interaction for particle repulsion.
	•	Respects devicePixelRatio for retina displays.
	•	Modular and reusable hooks.
	•	Cleanup on unmount to prevent memory leaks.
```

