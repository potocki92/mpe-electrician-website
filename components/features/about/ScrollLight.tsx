"use client";

import { useEffect, useRef } from "react";
import {
  arrange,
  outline,
  pointAt,
  progress,
  type Block,
  type Point,
} from "@/lib/led-path";
import styles from "./ScrollLight.module.css";

function measure(root: HTMLElement, width: number) {
  const blocks: Block[] = [];
  for (const node of root.querySelectorAll<HTMLElement>(
    "[data-led-source],[data-light]",
  )) {
    const kind = node.dataset.light ?? "source";
    if (node.closest("#contact") && kind !== "badge") continue;
    const r = node.getBoundingClientRect();
    if (!r.height || !r.width) continue;
    const badge = kind === "badge",
      heading = kind === "heading",
      label = kind === "label";
    const inset = kind === "faq" ? 22 : kind === "portfolio" ? 40 : 0;
    const pad = heading ? 12 : label ? 7 : kind === "pricing" ? 7 : 0;
    const end = heading
      ? (node.nextElementSibling?.getBoundingClientRect().bottom ?? r.bottom)
      : r.bottom;
    let half = Math.max(width / 2 - r.left, r.right - width / 2);
    if (heading && node.nextElementSibling)
      half = Math.max(
        half,
        node.nextElementSibling.getBoundingClientRect().width / 2,
      );
    blocks.push({
      top: r.top - pad + inset,
      bottom: end + pad - inset,
      half: Math.min(width / 2 - 7, half + pad),
      radius: badge || label ? 50 : 16,
      badge,
    });
    if (node.querySelector("[data-led-end]")) break;
  }
  return arrange(blocks);
}

function light(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  intensity: number,
) {
  if (intensity <= 0) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(w, h);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  g.addColorStop(0, "#fff4bf");
  g.addColorStop(0.12, "#ffd05eaa");
  g.addColorStop(0.42, "#ff9b003d");
  g.addColorStop(1, "#ff720000");
  ctx.globalAlpha = Math.min(1, intensity);
  ctx.fillStyle = g;
  ctx.fillRect(-1, -1, 2, 2);
  ctx.restore();
}

function trace(points: Point[], from: number, to: number) {
  const path = new Path2D();
  const a = pointAt(points, from),
    b = pointAt(points, to);
  path.moveTo(a.x, a.y);
  for (const p of points) if (p.at > from && p.at < to) path.lineTo(p.x, p.y);
  path.lineTo(b.x, b.y);
  return path;
}

function illuminate(
  ctx: CanvasRenderingContext2D,
  points: Point[],
  fraction: number,
  mirrored: boolean,
) {
  if (fraction <= 0) return;
  const length = points.at(-1)!.at;
  const lit = length * fraction;
  const head = pointAt(points, lit);
  const active = trace(points, 0, lit);
  const stroke = (path: Path2D, width: number, color: string) => {
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.stroke(path);
  };
  for (const side of mirrored ? [1, -1] : [1]) {
    ctx.save();
    ctx.scale(side, 1);
    stroke(active, 16, "#ff900008");
    stroke(active, 8, "#ffa00012");
    stroke(active, 4, "#ffac0029");
    stroke(active, 1.8, "#ffb71994");
    stroke(active, 0.85, "#ffebadb0");
    ctx.setLineDash([0.5, 5]);
    stroke(active, 1.3, "#fff7c96b");
    ctx.setLineDash([]);
    ctx.globalAlpha = fraction === 1 ? 0.08 : 1;
    const tail = Math.min(130, length * 0.65);
    for (let i = 0; i < 8; i++) {
      const section = trace(points, Math.max(0, lit - tail * (1 - i / 8)), lit);
      stroke(section, 12 - i, "#ff900013");
      stroke(section, 2.4, "#ffc32338");
      stroke(section, 1.15, "#fffee062");
    }
    if (fraction < 1) {
      light(ctx, head.x, head.y, 68, 58, 0.46);
      light(ctx, head.x, head.y, 16, 16, 0.95);
      stroke(trace(points, Math.max(0, lit - 6), lit), 2.6, "#fffce8");
    }
    ctx.restore();
  }
}

export function ScrollLight() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current,
      root = canvas?.closest("main");
    const ctx = canvas?.getContext("2d");
    if (!canvas || !root || !ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function draw() {
      frame = 0;
      if (!canvas || !ctx || !root) return;
      const w = document.documentElement.clientWidth,
        h = window.innerHeight;
      const start = root.querySelector("[data-led-source]");
      const end = root.querySelector("[data-led-end]");
      if (
        reduce.matches ||
        !start ||
        !end ||
        w < 160 ||
        start.getBoundingClientRect().top > h * 0.88 ||
        end.getBoundingClientRect().bottom < -100
      ) {
        canvas.hidden = true;
        return;
      }
      const blocks = measure(root, w);
      if (!blocks.length) return;
      const first = blocks[0],
        last = blocks[blocks.length - 1];
      const remaining = Math.max(
        0,
        document.documentElement.scrollHeight - window.scrollY - h,
      );
      // Let the first split appear before the panel reaches the centre of the screen.
      const scan = Math.max(
        h * 0.55 + Math.max(0, first.top - h * 0.35) * 0.38,
        last.bottom < h ? last.bottom - remaining : -Infinity,
      );
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.round(w * dpr),
        ch = Math.round(h * dpr);
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
        canvas.style.height = h + "px";
      }
      canvas.hidden = false;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.translate(w / 2, 0);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      let previous = first.top;
      for (const b of blocks) {
        if (b.top > h + 100 || previous > scan) break;
        if (b.bottom < -100) {
          previous = b.bottom;
          continue;
        }
        if (b.top > previous && b.top > -100) {
          const gap = b.top - previous;
          illuminate(
            ctx,
            [
              { x: 0, y: previous, at: 0 },
              { x: 0, y: b.top, at: gap },
            ],
            Math.min(1, (scan - previous) / gap),
            false,
          );
        }
        const t = progress(b, scan);
        if (t > 0) {
          if (b.badge)
            light(
              ctx,
              0,
              (b.top + b.bottom) / 2,
              b.half + 58,
              52,
              0.52 * Math.min(1, t * 3),
            );
          if (b === first) light(ctx, 0, b.top, 130, 38, 0.58);
          illuminate(ctx, outline(b), t, true);
        }
        previous = b.bottom;
      }
    }
    const resize = new ResizeObserver(schedule);
    resize.observe(root);
    const observer = new MutationObserver(schedule);
    observer.observe(root, { childList: true, subtree: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    root.addEventListener("transitionend", schedule);
    reduce.addEventListener("change", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      root.removeEventListener("transitionend", schedule);
      reduce.removeEventListener("change", schedule);
    };
  }, []);
  return (
    <canvas ref={ref} hidden aria-hidden="true" className={styles.overlay} />
  );
}
