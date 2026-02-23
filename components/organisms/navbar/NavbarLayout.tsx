"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";

import { NavbarLogo } from "@/components/atoms/navbar";
import {
  NavbarContactButton,
  NavbarDesktopList,
  NavbarMenuToggle,
  NavbarMobileDrawer,
} from "@/components/molecules/navbar";
import { useNavbar } from "@/hooks/navbar/useNavbar";
import { useNavbarActions } from "@/hooks/navbar/useNavbarActions";
import { useScrollPosition } from "@/hooks/scroll/useScrollPosition";
import { useHasMounted } from "@/hooks/useHasMounted";
import { useIsMobile } from "@/hooks/useIsMobile";

export const NavbarLayout = () => {
  const hasMounted = useHasMounted();
  const isScrolled = useScrollPosition();
  const { isMobileMenuOpen, closeMobileMenu } = useNavbar();
  const { handleSmoothScroll } = useNavbarActions();
  const isMobile = useIsMobile();

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMobileMenu();
      }
    };

    document.addEventListener("keydown", handleEscape);

    const firstLink = document.querySelector<HTMLAnchorElement>(
      "#mobile-nav-drawer a",
    );
    firstLink?.focus();

    return () => {
      document.removeEventListener("keydown", handleEscape);
      const toggleButton = document.querySelector<HTMLButtonElement>(
        'button[aria-controls="mobile-nav-drawer"]',
      );
      toggleButton?.focus();
    };
  }, [isMobileMenuOpen, closeMobileMenu]);

  return (
    <nav
      id="site-navbar"
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 transition-all duration-500 ${
          isScrolled
            ? "bg-background/70 backdrop-blur-md border-b border-border/40 shadow-sm"
            : "bg-transparent"
        }`}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between h-20 transition-[padding] duration-500 ${
            isScrolled ? "py-2" : "py-4"
          }`}
        >
          <NavbarLogo onClick={handleSmoothScroll("/")} />

          <NavbarDesktopList />

          <div className="flex items-center gap-4">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="hidden md:block"
            >
              <NavbarContactButton />
            </motion.div>
            <NavbarMenuToggle />
          </div>
        </div>
      </div>

      {/* Profesjonalny Drawer z animacją */}
      <AnimatePresence>
        {hasMounted && isMobile && isMobileMenuOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Zamknij menu"
              onClick={closeMobileMenu}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/45 backdrop-blur-md md:hidden"
            />
            <motion.div
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="relative z-50 overflow-hidden bg-background/95 border-b border-border/50 shadow-xl md:hidden"
            >
              <NavbarMobileDrawer />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};
