"use client";
import { Menu, X } from "lucide-react";

import { useNavbar } from "@/hooks/navbar/useNavbar";

export const NavbarMenuToggle = () => {
  const { isMobileMenuOpen, toggleMobileMenu } = useNavbar();

  return (
    <button
      onClick={toggleMobileMenu}
      className="md:hidden inline-flex items-center justify-center rounded-lg border border-border/60 bg-secondary/70 p-2 text-foreground transition-colors hover:bg-secondary cursor-pointer"
      aria-label={isMobileMenuOpen ? "Zamknij menu" : "Otwórz menu"}
      aria-expanded={isMobileMenuOpen}
      aria-controls="mobile-nav-drawer"
    >
      {isMobileMenuOpen ? (
        <X className="w-6 h-6 text-foreground" />
      ) : (
        <Menu className="w-6 h-6 text-foreground" />
      )}
    </button>
  );
};
