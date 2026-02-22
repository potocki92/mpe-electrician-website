"use client";
import { NavbarLink } from "@/components/atoms/navbar";
import { NAVBAR_LINKS } from "@/constants/navbar";
import { useNavbarActions } from "@/hooks/navbar/useNavbarActions";
import { useActiveSection } from "@/hooks/useActiveSection";

export const NavbarDesktopList = () => {
  const { handleSmoothScroll } = useNavbarActions();
  const activeSection = useActiveSection(NAVBAR_LINKS.map(link => link.id));

  return (
    <div className="hidden md:flex items-center gap-8">
      {NAVBAR_LINKS.map((link) => (
        <NavbarLink
          key={link.id}
          href={`#${link.id}`}
          {...link}
          onClick={handleSmoothScroll(`#${link.id}`)}
          isActive={activeSection === link.id} // To aktywuje pasek!
        />
      ))}
    </div>
  );
};