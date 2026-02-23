# hooks/webgl

Profesjonalny zestaw hooków do renderowania tła cząsteczek w WebGL2.

## Pliki

- `useWebGLContext.ts` – inicjalizuje kontekst WebGL2 dla `canvas`.
- `useWebGLProgram.ts` – buduje i linkuje program shaderów.
- `useWebGLResize.ts` – skaluje canvas względem `devicePixelRatio` i viewportu.
- `useWebGLMousePosition.ts` – mapuje pozycję myszy do przestrzeni NDC (`-1..1`).
- `useAdaptiveParticleCount.ts` – adaptuje liczbę cząsteczek do rozdzielczości.
- `useParticlesRenderer.ts` – uruchamia pętlę renderującą (`requestAnimationFrame`).

## Dlaczego ten podział

Rozdzielenie odpowiedzialności na mniejsze hooki upraszcza testowanie i umożliwia niezależne strojenie wydajności (shader, resize, input, pętla renderu).

## Minimalne użycie

```tsx
const canvasRef = useRef<HTMLCanvasElement>(null);
const gl = useWebGLContext(canvasRef);
const program = useWebGLProgram(gl);
const mouse = useWebGLMousePosition();
const count = useAdaptiveParticleCount(240);

useWebGLResize(canvasRef, gl);
useParticlesRenderer(gl, program, count, [1, 0.8, 0.2], 0.3, mouse);
```
