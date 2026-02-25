"use client";

import { useNavbarActions } from "@/components/layout/navbar/hooks/useNavbarActions";
import { NavbarLink } from "@/components/layout/navbar/ui";
import { useActiveSection } from "@/components/layout/navbar/hooks/useActiveSection";

import { NAVBAR_LINKS } from "./constants/navbar";

export const NavbarDesktopList = () => {
  const { handleSmoothScroll } = useNavbarActions();
  const activeSection = useActiveSection(NAVBAR_LINKS.map((link) => link.id));

  return (
    <div className="relative hidden md:flex items-center gap-8">
      {NAVBAR_LINKS.map((link) => (
        <div key={link.id} data-id={link.id}>
          <NavbarLink
            href={`#${link.id}`}
            {...link}
            isActive={activeSection === link.id}
            onClick={handleSmoothScroll(`#${link.id}`)}
          />
        </div>
      ))}
    </div>
  );
};
