"use client";

import { createContext, useState, ReactNode, useCallback } from "react";

import { useScrollPosition } from "@/hooks/scroll/useScrollPosition";

type NavbarContextType = {
  isScrolled: boolean;
  isMobileMenuOpen: boolean;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;
};

export const NavbarContext = createContext<NavbarContextType | undefined>(
  undefined,
);

export const NavbarProvider = ({ children }: { children: ReactNode }) => {
  const isScrolled = useScrollPosition();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);
  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);

  return (
    <NavbarContext.Provider
      value={{
        isScrolled,
        isMobileMenuOpen,
        toggleMobileMenu,
        closeMobileMenu,
      }}
    >
      {children}
    </NavbarContext.Provider>
  );
};
