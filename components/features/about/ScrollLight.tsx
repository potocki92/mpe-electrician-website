"use client";

import { useEffect, useRef } from "react";
import { railSegment, railX } from "@/lib/led-path";
import styles from "./ScrollLight.module.css";

export function ScrollLight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = ref.current;
    const root = rail?.closest("main");
    const start = root?.querySelector("[data-led-source]");
    const end = root?.querySelector("[data-led-end]");
    if (!rail || !root || !start || !end) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let measure = true;
    const draw = () => {
      frame = 0;
      if (reduce.matches) {
        rail.hidden = true;
        return;
      }
      const source = start.getBoundingClientRect();
      const contact = end.getBoundingClientRect();
      const height = window.innerHeight;
      const segment = railSegment(
        source.top,
        contact.top + contact.height / 2,
        height,
        document.documentElement.scrollHeight - window.scrollY - height,
      );
      if (!segment || !source.height || !contact.height) {
        rail.hidden = true;
        return;
      }
      if (measure) {
        let left = source.left;
        for (const node of root.querySelectorAll("[data-light]")) {
          const rect = node.getBoundingClientRect();
          if (rect.width) left = Math.min(left, rect.left);
        }
        rail.style.left = railX(left) + "px";
        measure = false;
      }
      rail.style.top = segment.top + "px";
      rail.style.height = segment.head - segment.top + "px";
      rail.hidden = false;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const invalidate = () => {
      measure = true;
      schedule();
    };
    const resize = new ResizeObserver(invalidate);
    resize.observe(root);
    const observer = new MutationObserver(invalidate);
    observer.observe(root, { childList: true, subtree: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", invalidate);
    reduce.addEventListener("change", invalidate);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", invalidate);
      reduce.removeEventListener("change", invalidate);
    };
  }, []);

  return <div ref={ref} hidden aria-hidden="true" className={styles.overlay} />;
}
