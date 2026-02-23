"use client";

import { useEffect, useState } from "react";

/**
 * Śledzi aktywną sekcję strony na podstawie przecięcia z viewportem.
 *
 * @param sectionIds - Lista identyfikatorów sekcji obserwowanych przez `IntersectionObserver`.
 * @returns Id aktualnie aktywnej sekcji.
 */
export const useActiveSection = (sectionIds: string[]): string => {
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? "");

  useEffect(() => {
    if (!sectionIds.length) return;

    const navbar = document.getElementById("site-navbar");
    const navbarHeight = navbar?.offsetHeight ?? 0;

    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        {
          root: null,
          rootMargin: `-${navbarHeight}px 0px 0px 0px`,
          threshold: 0.5,
        },
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [sectionIds]);

  return activeSection;
};
