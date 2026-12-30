"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";

import { useHashScroll } from "@/components/layout/navbar/hooks/useHashScroll";
import { useNavbar } from "@/components/layout/navbar/hooks/useNavbar";
import { useNavbarActions } from "@/components/layout/navbar/hooks/useNavbarActions";
import { NavbarLogo } from "@/components/layout/navbar/ui";
import { useScrollPosition } from "@/hooks/scroll/useScrollPosition";
import { useHasMounted } from "@/hooks/useHasMounted";
import { useIsMobile } from "@/hooks/useIsMobile";
import { cn } from "@/lib/utils";

import { NavbarContactButton } from "./navbar_contact_button";
import { NavbarDesktopList } from "./navbar_desktop_list";
import { NavbarMenuToggle } from "./navbar_menu_toggle";
import { NavbarMobileDrawer } from "./navbar_mobile_drawer";

export const NavbarLayout = () => {
  useHashScroll();
  const hasMounted = useHasMounted();
  const { isMobileMenuOpen, closeMobileMenu } = useNavbar();
  const { handleSmoothScroll } = useNavbarActions();
  const isMobile = useIsMobile();
  const drawerRef = useRef<HTMLDivElement | null>(null);

  const isScrolled = useScrollPosition(10);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    if (!isMobile) {
      closeMobileMenu();
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileMenuOpen, isMobile, closeMobileMenu]);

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

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      const toggleButton = document.querySelector(
        'button[aria-controls="mobile-nav-drawer"]',
      );

      if (drawerRef.current?.contains(target)) return;
      if (toggleButton?.contains(target)) return;

      closeMobileMenu();
    };

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isMobileMenuOpen, closeMobileMenu]);

  return (
    <nav
      id="site-navbar"
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        isScrolled || isMobileMenuOpen
          ? "border-b border-border/50 bg-background/70 shadow-sm backdrop-blur-md"
          : "border-b border-transparent bg-transparent shadow-none",
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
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
              className="fixed inset-0 z-30 md:hidden"
            />
            <motion.div
              ref={drawerRef}
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="relative z-50 mx-4 mb-4 overflow-hidden shadow-2xl md:hidden"
            >
              <NavbarMobileDrawer />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};
