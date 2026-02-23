import { useEffect, useState } from "react";
import { NAVBAR_ACTIVE_SECTION_OFFSET } from "@/hooks/navbar/navbarScrollConfig";

export const useActiveSection = (sectionIds: string[]) => {
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? "");

  useEffect(() => {
    if (!sectionIds.length) return;

    const handleScroll = () => {
      const navbar = document.getElementById("site-navbar");
      const navbarHeight = navbar?.offsetHeight ?? 0;

      const triggerPoint =
        navbarHeight + NAVBAR_ACTIVE_SECTION_OFFSET;

      let current = sectionIds[0];

      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (!section) continue;

        const rect = section.getBoundingClientRect();

        if (rect.top <= triggerPoint) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [sectionIds]);

  return activeSection;
};