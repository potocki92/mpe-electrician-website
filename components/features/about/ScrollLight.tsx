"use client";

import { useEffect, useRef } from "react";
import { litDistance, pointAt, strip, type Strip } from "@/lib/led-path";
import styles from "./ScrollLight.module.css";

function paint(
  ctx: CanvasRenderingContext2D,
  track: Strip,
  lit: number,
  top: number,
  screen: number,
) {
  const { points, length, enter, edge, height } = track;
  const head = pointAt(points, lit);
  function glow(x: number, y: number, w: number, h: number, intensity: number) {
    if (y + h < 0 || y - h > screen || intensity <= 0) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(w, h);
    const falloff = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    falloff.addColorStop(0, "#ffdf84");
    falloff.addColorStop(0.14, "#ffb30096");
    falloff.addColorStop(0.42, "#ff880034");
    falloff.addColorStop(1, "#ff780000");
    ctx.globalAlpha = intensity;
    ctx.fillStyle = falloff;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
  }
  const power = Math.min(1, lit / 30);
  const arrival = Math.max(0, 1 - (length - lit) / 95);
  glow(0, top, 160, 40, 0.64 * power);
  glow(0, top + height, 145, 72, 0.72 * arrival);
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.scale(side, 1);
    // Diffuse reflections across the adjacent surface, strongest near the moving front.
    if (lit > enter) {
      const reflected = ctx.createLinearGradient(edge - 78, 0, edge, 0);
      reflected.addColorStop(0, "#ff900000");
      reflected.addColorStop(0.72, "#ff9b0009");
      reflected.addColorStop(1, "#ffae0028");
      ctx.fillStyle = reflected;
      ctx.fillRect(
        edge - 78,
        top + track.bend,
        78,
        Math.min(lit - enter, length - 2 * enter),
      );
    }
    function trace(from: number, to: number) {
      const a = pointAt(points, from),
        b = pointAt(points, to);
      const path = new Path2D();
      path.moveTo(a.x, top + a.y);
      for (const p of points)
        if (p.at > from && p.at < to) path.lineTo(p.x, top + p.y);
      path.lineTo(b.x, top + b.y);
      return path;
    }
    function stroke(path: Path2D, width: number, color: string) {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke(path);
    }
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const active = trace(0, lit);
    stroke(active, 18, "#ff8c0007");
    stroke(active, 10, "#ff98000d");
    stroke(active, 5, "#ffad0022");
    stroke(active, 2.4, "#ffae005c");
    stroke(active, 1.1, "#ffdc8999");
    ctx.setLineDash([0.6, 6]);
    stroke(active, 1.35, "#fff3bc88");
    ctx.setLineDash([]);
    if (head.y + top >= -80 && head.y + top < screen + 240) {
      const tail = Math.min(190, screen * 0.24);
      for (let i = 0; i < 12; i++) {
        const path = trace(Math.max(0, lit - tail * (1 - i / 12)), lit);
        stroke(path, 14 - i, "#ff980010");
        stroke(path, 2.6, "#ffbd0038");
        stroke(path, 1.35, "#fffbe055");
      }
      const atSide = lit >= enter && lit <= length - enter;
      glow(
        head.x,
        top + head.y,
        atSide ? 94 : 60,
        atSide ? 142 : 45,
        0.46 * power,
      );
      glow(head.x, top + head.y, 20, 20, 0.96 * power);
      stroke(trace(Math.max(0, lit - 10), lit), 2.1, "#fffce6");
    }
    ctx.restore();
  }
}

export function ScrollLight() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const root = canvas?.closest("main");
    const ctx = canvas?.getContext("2d");
    if (!canvas || !root || !ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      track: Strip | undefined,
      width = 0;
    let source: HTMLElement | null = null,
      end: HTMLElement | null = null;
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function draw() {
      frame = 0;
      if (!canvas || !root || !ctx) return;
      if (reduce.matches || !source || !end) {
        canvas.hidden = true;
        return;
      }
      const start = source.getBoundingClientRect();
      const finish = end.getBoundingClientRect();
      const top = start.bottom - 1;
      const height = finish.top - top;
      const w = document.documentElement.clientWidth,
        h = window.innerHeight;
      if (top > h * 0.92 || finish.top < -90 || height < 100 || w < 160) {
        canvas.hidden = true;
        return;
      }
      if (!track || w !== width || Math.abs(height - track.height) > 0.5) {
        width = w;
        track = strip(w, height);
      }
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
      ctx.translate(start.left + start.width / 2, 0);
      const travel = litDistance(track, top, h);
      // On very tall screens the page may end before the contact heading reaches the centre.
      const remaining = Math.max(
        0,
        document.documentElement.scrollHeight - window.scrollY - h,
      );
      const floor =
        finish.top < h ? track.length * Math.max(0, 1 - remaining / 180) : 0;
      const lit = Math.max(travel, floor);
      if (lit > 0) paint(ctx, track, lit, top, h);
    }
    const resize = new ResizeObserver(schedule);
    resize.observe(root);
    const bind = () => {
      source = root.querySelector<HTMLElement>("[data-led-source]");
      end =
        root.querySelector<HTMLElement>("[data-led-end]")?.parentElement ??
        null;
      if (source && end) {
        resize.observe(source);
        resize.observe(end);
        observer.disconnect();
      }
      schedule();
    };
    const observer = new MutationObserver(bind);
    observer.observe(root, { childList: true, subtree: true });
    bind();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduce.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduce.removeEventListener("change", schedule);
    };
  }, []);
  return (
    <canvas ref={ref} hidden aria-hidden="true" className={styles.overlay} />
  );
}
