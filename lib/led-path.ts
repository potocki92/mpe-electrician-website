export type Block = {
  top: number;
  bottom: number;
  half: number;
  radius: number;
  badge?: boolean;
};
export type Point = { x: number; y: number; at: number };
export function outline(b: Block) {
  const { top, bottom, half } = b;
  const r = Math.min(b.radius, half, (bottom - top) / 2);
  const points: Point[] = [];
  function add(x: number, y: number) {
    const prev = points.at(-1);
    const delta = prev ? Math.hypot(x - prev.x, y - prev.y) : 0;
    if (prev && delta < 0.00001) return;
    points.push({ x, y, at: (prev?.at ?? 0) + delta });
  }
  add(0, top);
  add(half - r, top);
  for (let i = 1; i <= 12; i++) {
    const angle = (i * Math.PI) / 24;
    add(half - r + r * Math.sin(angle), top + r - r * Math.cos(angle));
  }
  add(half, bottom - r);
  for (let i = 1; i <= 12; i++) {
    const angle = (i * Math.PI) / 24;
    add(half - r + r * Math.cos(angle), bottom - r + r * Math.sin(angle));
  }
  add(0, bottom);
  return points;
}
export function pointAt(points: Point[], distance: number) {
  if (distance <= 0) return points[0];
  for (let i = 1; i < points.length; i++) {
    const p = points[i],
      a = points[i - 1];
    if (distance > p.at) continue;
    const t = (distance - a.at) / (p.at - a.at);
    return { x: a.x + (p.x - a.x) * t, y: a.y + (p.y - a.y) * t, at: distance };
  }
  return points.at(-1)!;
}
// Adjacent cards in the same row share an outer perimeter. Keep a clear
// vertical channel between successive outlines, including during reflow.
export function arrange(blocks: Block[]) {
  const rows: Block[] = [];
  for (const b of blocks) {
    const prev = rows.at(-1);
    if (prev && Math.abs(prev.top - b.top) < 4) {
      prev.half = Math.max(prev.half, b.half);
      prev.bottom = Math.max(prev.bottom, b.bottom);
    } else {
      const next = { ...b };
      if (prev && prev.bottom > next.top - 6) {
        const seam = (prev.bottom + next.top) / 2;
        prev.bottom = seam - 3;
        next.top = seam + 3;
      }
      rows.push(next);
    }
  }
  return rows.filter((b) => b.bottom > b.top);
}
export function progress(b: Block, scan: number) {
  return Math.min(1, Math.max(0, (scan - b.top) / (b.bottom - b.top)));
}
