"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { NavbarLink } from "@/components/atoms/navbar";
import { NAVBAR_LINKS } from "@/constants/navbar";
import { useNavbarActions } from "@/hooks/navbar/useNavbarActions";
import { useActiveSection } from "@/hooks/useActiveSection";

export const NavbarDesktopList = () => {
  const { handleSmoothScroll } = useNavbarActions();
  const activeSection = useActiveSection(
    NAVBAR_LINKS.map((link) => link.id)
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const [underline, setUnderline] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const activeLink = containerRef.current?.querySelector(
      `[data-id="${activeSection}"]`
    ) as HTMLElement | null;

    if (activeLink) {
      const { offsetLeft, offsetWidth } = activeLink;

      setUnderline({
        left: offsetLeft,
        width: offsetWidth,
      });
    }
  }, [activeSection]);

  return (
    <div
      ref={containerRef}
      className="relative hidden md:flex items-center gap-8"
    >
      {NAVBAR_LINKS.map((link) => (
        <div key={link.id} data-id={link.id}>
          <NavbarLink
            href={`#${link.id}`}
            {...link}
            onClick={handleSmoothScroll(`#${link.id}`)}
            isActive={activeSection === link.id}
          />
        </div>
      ))}

      <motion.div
        className="absolute bottom-0 h-[2px] bg-primary rounded-full"
        animate={{
          left: underline.left,
          width: underline.width,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 35 }}
      />
    </div>
  );
};