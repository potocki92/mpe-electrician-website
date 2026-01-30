import { NAVBAR_LINKS } from "@/constants/navbar";
import { NavbarLink } from "./NavbarLink";

export const NavbarDesktopList = () => (
  <div className="hidden md:flex items-center gap-8">
    {NAVBAR_LINKS.map((link) => (
      <NavbarLink key={link.id} {...link} />
    ))}
  </div>
);
