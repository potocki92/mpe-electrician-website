"use client";

import { createContext, useState, ReactNode, useCallback } from "react";

import { NavbarContextType } from "@/components/layout/navbar/types";

export const NavbarContext = createContext<NavbarContextType | undefined>(
  undefined,
);

/**
 * Zarządza stanem otwarcia mobilnego drawer'a i udostępnia akcje sterujące.
 */
export const NavbarProvider = ({ children }: { children: ReactNode }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = useCallback(
    () => setIsMobileMenuOpen((prev) => !prev),
    [],
  );
  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);

  return (
    <NavbarContext.Provider
      value={{
        isMobileMenuOpen,
        toggleMobileMenu,
        closeMobileMenu,
      }}
    >
      {children}
    </NavbarContext.Provider>
  );
};
