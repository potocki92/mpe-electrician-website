"use client";

/**
 * Creates and compiles WebGL program.
 */
export const useWebGLProgram = (
  gl: WebGL2RenderingContext | null
) => {
  if (!gl) return null;

  const vertex = `#version 300 es
  in vec2 position;
  uniform float u_time;
  uniform float u_speed;
  void main() {
    vec2 pos = position;
    pos.x += sin(u_time * u_speed + position.y * 4.0) * 0.02;
    pos.y += cos(u_time * u_speed + position.x * 4.0) * 0.02;
    gl_Position = vec4(pos, 0.0, 1.0);
    gl_PointSize = 3.0;
  }`;

  const fragment = `#version 300 es
  precision highp float;
  out vec4 outColor;
  uniform vec3 u_color;
  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    float glow = smoothstep(0.5, 0.0, dist);
    outColor = vec4(u_color, glow);
  }`;

  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
  };

  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl.VERTEX_SHADER, vertex));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragment));
  gl.linkProgram(program);

  return program;
};