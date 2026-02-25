"use client";

import { useEffect, useState, useRef } from "react";

export const useActiveSection = (sectionIds: string[]): string => {
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? "");

  const sectionIdsRef = useRef(sectionIds);
  const activeSectionRef = useRef(activeSection);

  // Aktualizujemy refy żeby uniknąć problemów z domknięciami
  useEffect(() => {
    sectionIdsRef.current = sectionIds;
  }, [sectionIds]);

  useEffect(() => {
    activeSectionRef.current = activeSection;
  }, [activeSection]);

  useEffect(() => {
    if (!sectionIds.length || typeof window === "undefined") return;

    const determineActiveSection = () => {
      const navbar = document.getElementById("site-navbar");
      const navbarHeight = navbar?.offsetHeight ?? 80;
      const triggerPoint = navbarHeight + 20;

      const currentIds = sectionIdsRef.current;

      // 1️⃣ Góra strony
      if (window.scrollY < 10) {
        if (activeSectionRef.current !== currentIds[0]) {
          setActiveSection(currentIds[0]);
        }
        return;
      }

      // 2️⃣ Dół strony
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 50
      ) {
        const last = currentIds[currentIds.length - 1];
        if (activeSectionRef.current !== last) {
          setActiveSection(last);
        }
        return;
      }

      // 3️⃣ Logika sekcji pod navbar
      let newActive = activeSectionRef.current;

      for (const id of currentIds) {
        const element = document.getElementById(id);
        if (!element) continue;

        const rect = element.getBoundingClientRect();

        if (rect.top <= triggerPoint && rect.bottom > triggerPoint) {
          newActive = id;
          break; // ważne — przerywamy przy pierwszym dopasowaniu
        }
      }

      if (newActive !== activeSectionRef.current) {
        setActiveSection(newActive);
      }
    };

    // 🔥 requestAnimationFrame throttle (stabilniejszy niż isPaused)
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          determineActiveSection();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", determineActiveSection);

    determineActiveSection();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", determineActiveSection);
    };
  }, [sectionIds]);

  return activeSection;
};