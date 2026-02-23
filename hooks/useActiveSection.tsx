import { useEffect, useState } from "react";

import { NAVBAR_ACTIVE_SECTION_OFFSET } from "@/hooks/navbar/navbarScrollConfig";

export const useActiveSection = (sectionIds: string[]) => {
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? "");

  useEffect(() => {
    if (!sectionIds.length) return;

    const resolveActiveSection = () => {
      const navbar = document.getElementById("site-navbar");
      const navbarHeight = navbar?.offsetHeight ?? 0;
      const scrollPosition = window.scrollY + navbarHeight + NAVBAR_ACTIVE_SECTION_OFFSET;

      const currentSection = [...sectionIds]
        .reverse()
        .find((id) => {
          const section = document.getElementById(id);
          return section && section.offsetTop <= scrollPosition;
        });

      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    resolveActiveSection();
    window.addEventListener("scroll", resolveActiveSection, { passive: true });
    window.addEventListener("resize", resolveActiveSection);

    return () => {
      window.removeEventListener("scroll", resolveActiveSection);
      window.removeEventListener("resize", resolveActiveSection);
    };
  }, [sectionIds]);

  return activeSection;
};
