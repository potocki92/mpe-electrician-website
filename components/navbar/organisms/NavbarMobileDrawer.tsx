"use client";
import {
  NavbarContactButton,
  NavbarMobileLink,
} from "@/components/navbar/molecules";
import { NAVBAR_LINKS } from "@/constants/navbar";

export const NavbarMobileDrawer = () => {
  return (
        <div className="flex flex-col gap-2 px-4 py-4 space-y-2">
          {NAVBAR_LINKS.map((link) => (
            <NavbarMobileLink key={link.id} href={link.id} {...link} />
          ))}
          <div className="pt-2">
            <NavbarContactButton mobile />
          </div>
        </div>
  );
};
