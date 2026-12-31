export type Point = { x: number; y: number; at: number };
const clamp = (t: number) => Math.max(0, Math.min(1, t));

// One half of the strip, measured in CSS pixels from the centre of the panel.
export function strip(width: number, height: number) {
  const points: Point[] = [];
  const edge = Math.min(
    width / 2 - Math.max(7, Math.min(12, width * 0.02)),
    660,
  );
  const bend = Math.min(54, height / 4);
  function add(x: number, y: number) {
    const prev = points.at(-1);
    const at = prev ? prev.at + Math.hypot(x - prev.x, y - prev.y) : 0;
    points.push({ x, y, at });
  }
  // Rounded turns leave the centre vertically, run across the gap, then hug the gutter.
  const r = Math.min(17, bend / 3, edge / 4);
  add(0, 0);
  add(0, bend / 2 - r);
  for (let i = 1; i <= 12; i++) {
    const a = (i * Math.PI) / 24;
    add(r * (1 - Math.cos(a)), bend / 2 - r + r * Math.sin(a));
  }
  add(edge - r, bend / 2);
  for (let i = 1; i <= 12; i++) {
    const a = (i * Math.PI) / 24;
    add(edge - r + r * Math.sin(a), bend / 2 + r * (1 - Math.cos(a)));
  }
  add(edge, bend);
  const enter = points.at(-1)!.at;
  for (const p of [...points].reverse()) add(p.x, height - p.y);
  const length = points.at(-1)!.at;
  return { points, enter, length, bend, height, edge };
}
export type Strip = ReturnType<typeof strip>;
export function litDistance(track: Strip, top: number, viewport: number) {
  const { enter, length, bend, height } = track;
  const aim = viewport * 0.58;
  const y = aim - top;
  if (y < bend)
    return enter * clamp((y + viewport * 0.34) / (bend + viewport * 0.34));
  if (y <= height - bend) return enter + y - bend;
  return (
    length -
    enter +
    enter * clamp((y - height + bend) / (bend + viewport * 0.2))
  );
}
export function pointAt(points: Point[], at: number) {
  if (at <= 0) return points[0];
  for (let i = 1; i < points.length; i++) {
    const next = points[i],
      prev = points[i - 1];
    if (at > next.at) continue;
    const t = (at - prev.at) / (next.at - prev.at);
    return {
      x: prev.x + (next.x - prev.x) * t,
      y: prev.y + (next.y - prev.y) * t,
      at,
    };
  }
  return points.at(-1)!;
}
