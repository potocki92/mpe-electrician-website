"use client";
import { Phone } from "lucide-react";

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
        <a
          href={`tel:${process.env.NEXT_PUBLIC_CONTACT_TELEPHONE_NUMBER || ""}`}
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold tracking-wide text-black active:brightness-90"
        >
          <Phone className="size-4 fill-current" aria-hidden="true" />
          Zadzwoń teraz
        </a>
      </div>
    </div>
  );
};
