"use client";
import { Menu, X } from "lucide-react";

import { useNavbar } from "@/hooks/navbar/useNavbar";

export const NavbarMenuToggle = () => {
  const { isMobileMenuOpen, toggleMobileMenu } = useNavbar();

  return (
    <button
      onClick={toggleMobileMenu}
      className="md:hidden hover:bg-secondary rounded-lg transition-colors cursor-pointer p-1"
      aria-label="Toggle menu"
      aria-expanded={isMobileMenuOpen}
      aria-controls="mobile-nav-drawer"
    >
      {isMobileMenuOpen ? (
        <X className="w-6 h-6" />
      ) : (
        <Menu className="w-6 h-6" />
      )}
    </button>
  );
};
