"use client";
import { useNavbar } from "@/hooks/navbar/useNavbar";
import { NavbarLogo } from "@/components/navbar/atoms";
import {
  NavbarDesktopList,
  NavbarMobileDrawer,
} from "@/components/navbar/organisms";
import {
  NavbarContactButton,
  NavbarMenuToggle,
} from "@/components/navbar/molecules";
import { useNavbarActions } from "@/hooks/navbar/useNavbarActions";
import { useIsMobile } from "@/hooks/useIsMobile";
export const NavbarLayout = () => {
  const { isScrolled, isMobileMenuOpen } = useNavbar();
  const { handleSmoothScroll } = useNavbarActions();
  const isMobile = useIsMobile();
  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen
          ? "bg-background/70 backdrop-blur-xl border-b border-border/50 shadow-lg shadow-black/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <NavbarLogo onClick={handleSmoothScroll("/")} />
          <NavbarDesktopList />
          <div className="z-10 flex items-center gap-3">
            <NavbarContactButton />
            <NavbarMenuToggle />
          </div>
        </div>
      </div>
      {isMobile && isMobileMenuOpen && <NavbarMobileDrawer />}
    </nav>
  );
};
