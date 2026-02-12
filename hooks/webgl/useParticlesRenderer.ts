"use client";

import { useEffect, useRef } from "react";

/**
 * GPU-based particle renderer loop.
 */
export const useParticlesRenderer = (
  gl: WebGL2RenderingContext | null,
  program: WebGLProgram | null,
  count: number,
  color: [number, number, number],
  speed: number
) => {
  const frameRef = useRef<number>();

  useEffect(() => {
    if (!gl || !program) return;

    gl.useProgram(program);

    const positions = new Float32Array(count * 2);
    for (let i = 0; i < count * 2; i++) {
      positions[i] = Math.random() * 2 - 1;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);

    const loc = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    gl.uniform3fv(gl.getUniformLocation(program, "u_color"), color);
    gl.uniform1f(gl.getUniformLocation(program, "u_speed"), speed);

    let start = performance.now();

    const render = () => {
      const time = (performance.now() - start) * 0.001;

      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(gl.getUniformLocation(program, "u_time"), time);
      gl.drawArrays(gl.POINTS, 0, count);

      frameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (frameRef.current)
        cancelAnimationFrame(frameRef.current);
    };
  }, [gl, program, count, color, speed]);
};