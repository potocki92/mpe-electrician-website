"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import { NavbarLogo } from "@/components/atoms/navbar";
import {
  NavbarContactButton,
  NavbarDesktopList,
  NavbarMenuToggle,
  NavbarMobileDrawer,
} from "@/components/molecules/navbar";
import { useNavbar } from "@/hooks/navbar/useNavbar";
import { useNavbarActions } from "@/hooks/navbar/useNavbarActions";
import { useHasMounted } from "@/hooks/useHasMounted";
import { useIsMobile } from "@/hooks/useIsMobile";
import { cn } from "@/lib/utils";

export const NavbarLayout = () => {
  const hasMounted = useHasMounted();
  const { isMobileMenuOpen, closeMobileMenu } = useNavbar();
  const { handleSmoothScroll } = useNavbarActions();
  const isMobile = useIsMobile();
  const [isScrolled, setIsScrolled] = useState(false);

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

  return (
    <nav
      id="site-navbar"
      className={cn(
        "fixed top-0 left-0 right-0 z-[60] transition-all duration-300",
        isScrolled || isMobileMenuOpen
          ? "border-b border-border/50 bg-background/95 shadow-sm backdrop-blur"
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
              className="fixed inset-0 z-40 bg-background/35 backdrop-blur-xl md:hidden"
            />
            <motion.div
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="relative z-50 overflow-hidden border-b border-white/20 bg-white/10 shadow-xl backdrop-blur-2xl supports-[backdrop-filter]:bg-white/10 md:hidden"
            >
              <NavbarMobileDrawer />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};
