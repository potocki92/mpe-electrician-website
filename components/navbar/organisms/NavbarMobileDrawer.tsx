import { NAVBAR_LINKS } from "@/constants/navbar";
import { useNavbar } from "@/hooks/useNavbar";
import { NavbarContactButton, NavbarMobileLink } from "@/components/navbar/molecules";

export const NavbarMobileDrawer = () => {
  const { isMobileMenuOpen } = useNavbar();

  return (
    <div
      className={`md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-border overflow-hidden transition-all duration-300 ${
        isMobileMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
      }`}
    >
      <div className="flex flex-col gap-2 px-4 py-4 space-y-2">
        {NAVBAR_LINKS.map((link) => (
          <NavbarMobileLink key={link.id} href={link.id} {...link} />
        ))}
        <div className="pt-2">
          <NavbarContactButton mobile />
        </div>
      </div>
    </div>
  );
};
