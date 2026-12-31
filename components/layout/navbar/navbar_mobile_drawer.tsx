"use client";
import { NavbarContactButton } from "./navbar_contact_button";

import { useActiveSection } from "@/components/layout/navbar/hooks/useActiveSection";

import { NAVBAR_LINKS } from "./constants/navbar";
import { NavbarMobileLink } from "./navbar_mobile_link";

export const NavbarMobileDrawer = () => {
  const activeSection = useActiveSection(NAVBAR_LINKS.map((link) => link.id));
  return (
    <div className="flex flex-col gap-2 px-4 py-4 space-y-2">
      {NAVBAR_LINKS.map((link) => (
        <NavbarMobileLink
          key={link.id}
          href={`#${link.id}`}
          {...link}
          isActive={activeSection === link.id}
        />
      ))}
      <div className="pt-2 border-t border-border/40">
        <NavbarContactButton />
      </div>
    </div>
  );
};
