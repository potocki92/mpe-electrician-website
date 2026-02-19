"use client";
import { AnimatePresence, motion } from "motion/react";

import { NavbarLogo } from "@/components/atoms/navbar";
import {
  NavbarContactButton,
  NavbarDesktopList,
  NavbarMenuToggle,
  NavbarMobileDrawer,
} from "@/components/molecules/navbar";
import { useNavbar } from "@/hooks/navbar/useNavbar";
import { useNavbarActions } from "@/hooks/navbar/useNavbarActions";
import { useIsMobile } from "@/hooks/useIsMobile";

export const NavbarLayout = () => {
  const { isScrolled, isMobileMenuOpen } = useNavbar();
  const { handleSmoothScroll } = useNavbarActions();
  const isMobile = useIsMobile();
  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled || isMobileMenuOpen
          ? "bg-background/80 backdrop-blur-md border-b border-border/40 shadow-sm"
          : "bg-transparent py-2"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between transition-all duration-500 ${
            isScrolled ? "h-16" : "h-20"
          }`}
        >
          <NavbarLogo onClick={handleSmoothScroll("/")} />

          <NavbarDesktopList />

          <div className="flex items-center gap-4">
            {!isMobile && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <NavbarContactButton />
              </motion.div>
            )}
            <NavbarMenuToggle />
          </div>
        </div>
      </div>

      {/* Profesjonalny Drawer z animacją */}
      <AnimatePresence>
        {isMobile && isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden bg-background/95 backdrop-blur-xl border-b border-border/40"
          >
            <NavbarMobileDrawer />
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
