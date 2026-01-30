"use client";
import { useNavbar } from "@/hooks/useNavbar";
import {
  NavbarContactButton,
  NavbarDesktopList,
  NavbarLogo,
  NavbarMenuToggle,
  NavbarMobileDrawer,
} from "@/components/navbar";

export const NavbarLayout = () => {
  const { isScrolled } = useNavbar();
  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/70 backdrop-blur-xl border-b border-border/50 shadow-lg shadow-black/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <NavbarLogo />
          <NavbarDesktopList />
          <div className="z-10 flex items-center gap-3">
            <NavbarContactButton />
            <NavbarMenuToggle />
          </div>
        </div>
      </div>
      <NavbarMobileDrawer />
    </nav>
  );
};
