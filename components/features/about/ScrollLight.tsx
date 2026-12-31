"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./ScrollLight.module.css";

export function ScrollLight({ children }: { children: ReactNode }) {
  const anchor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = anchor.current;
    const source = document.querySelector<HTMLElement>("[data-led-source]");
    if (!target || !source) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = false;

    function draw() {
      frame = 0;
      if (!target || !source || motion.matches) return;
      const start = source.getBoundingClientRect().bottom;
      const end = target.getBoundingClientRect().top;
      const gap = Math.max(0, end - start);
      const viewport = window.innerHeight;
      // Start as the panel clears the lower edge. Arrive near mid-screen.
      const distance = Math.max(1, viewport * 0.4 + gap);
      const progress = Math.max(0, Math.min(1, (viewport * 0.92 - start) / distance));
      const style = target.style;
      style.setProperty("--gap", gap + "px");
      style.setProperty("--lit", gap * progress + "px");
      style.setProperty("--source", String(Math.min(1, progress * 6)));
      style.setProperty("--arrival", String(Math.max(0, (progress - 0.8) * 5)));
    }
    function schedule() {
      if (visible && !motion.matches && !frame) frame = requestAnimationFrame(draw);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }, { rootMargin: "200px 0px" });
    observer.observe(target);
    const resize = new ResizeObserver(schedule);
    resize.observe(source);
    resize.observe(target);
    if (source.parentElement) resize.observe(source.parentElement);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <div ref={anchor} className={styles.target}>
      <span className={styles.track} aria-hidden="true">
        <span className={styles.light} />
      </span>
      {children}
    </div>
  );
}
