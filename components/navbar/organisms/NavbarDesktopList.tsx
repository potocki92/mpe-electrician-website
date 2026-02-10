"use client";
import { NavbarLink } from "@/components/navbar/atoms";
import { NAVBAR_LINKS } from "@/constants/navbar";
import { useNavbarActions } from "@/hooks/navbar/useNavbarActions";

export const NavbarDesktopList = () => {
  const { handleSmoothScroll } = useNavbarActions();

  return (
    <div className="hidden md:flex items-center gap-8">
      {NAVBAR_LINKS.map((link) => (
        <NavbarLink
          key={link.id}
          href={`#${link.id}`}
          {...link}
          onClick={handleSmoothScroll(link.id)}
        />
      ))}
    </div>
  );
};
