"use client";

import { useEffect, useRef } from "react";

export const useParticlesRenderer = (
  gl: WebGL2RenderingContext | null,
  program: WebGLProgram | null,
  count: number,
  color: [number, number, number],
  speed: number,
  mouse: { x: number; y: number } = { x: 0, y: 0 },
) => {
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    if (!gl || !program) return;

    gl.useProgram(program);

    // przygotowanie pozycji cząstek
    const positions = new Float32Array(count * 2);
    for (let i = 0; i < count * 2; i++) {
      positions[i] = Math.random() * 2 - 1;
    }

    // tworzenie bufferu
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);

    // atrybuty
    const posLoc = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    // uniformy (cache)
    const uColor = gl.getUniformLocation(program, "u_color");
    const uSpeed = gl.getUniformLocation(program, "u_speed");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uMouse = gl.getUniformLocation(program, "u_mouse");

    if (uColor) gl.uniform3fv(uColor, color);
    if (uSpeed) gl.uniform1f(uSpeed, speed);

    let start = performance.now();

    const render = () => {
      const time = (performance.now() - start) * 0.001;

      gl.clear(gl.COLOR_BUFFER_BIT);

      if (uTime) gl.uniform1f(uTime, time);
      if (uMouse) gl.uniform2fv(uMouse, [mouse.x, mouse.y]);

      gl.drawArrays(gl.POINTS, 0, count);

      frameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, [gl, program, count, color, speed, mouse.x, mouse.y]);
};
