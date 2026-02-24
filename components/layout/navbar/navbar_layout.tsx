"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { NavbarLogo } from "@/components/layout/navbar/ui";
import { useHashScroll } from "@/hooks/navbar/useHashScroll";
import { useNavbar } from "@/hooks/navbar/useNavbar";
import { useNavbarActions } from "@/hooks/navbar/useNavbarActions";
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
  const [isScrolled, setIsScrolled] = useState(false);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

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
        "fixed top-0 left-0 right-0 z-[60] transition-all duration-300",
        isMobile || isScrolled || isMobileMenuOpen
          ? "border-b border-border/50 bg-background/95 shadow-sm"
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
              className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm md:hidden"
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
              className="relative z-50 mx-4 mb-4 overflow-hidden rounded-2xl border border-white/15 bg-card/95 shadow-2xl backdrop-blur-xl md:hidden"
            >
              <NavbarMobileDrawer />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};
