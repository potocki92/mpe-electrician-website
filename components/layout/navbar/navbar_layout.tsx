"use client";
import { X } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";

import { useHashScroll } from "@/components/layout/navbar/hooks/useHashScroll";
import { useNavbar } from "@/components/layout/navbar/hooks/useNavbar";
import { useNavbarActions } from "@/components/layout/navbar/hooks/useNavbarActions";
import { NavbarLogo } from "@/components/layout/navbar/ui";
import { useScrollPosition } from "@/hooks/scroll/useScrollPosition";
import { useIsMobile } from "@/hooks/useIsMobile";
import { cn } from "@/lib/utils";

import { NavbarContactButton } from "./navbar_contact_button";
import { NavbarDesktopList } from "./navbar_desktop_list";
import { NavbarMenuToggle } from "./navbar_menu_toggle";
import { NavbarMobileDrawer } from "./navbar_mobile_drawer";

export const NavbarLayout = () => {
  useHashScroll();
  const { isMobileMenuOpen, closeMobileMenu } = useNavbar();
  const { handleSmoothScroll } = useNavbarActions();
  const isMobile = useIsMobile();
  const drawerRef = useRef<HTMLDialogElement | null>(null);

  const isScrolled = useScrollPosition(10);

  useEffect(() => {
    const drawer = drawerRef.current;
    if (!isMobileMenuOpen || !drawer) return;
    if (!isMobile) {
      closeMobileMenu();
      return;
    }

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    drawer.showModal();
    drawer.scrollTop = 0;
    drawer.querySelector<HTMLAnchorElement>("nav a")?.focus({ preventScroll: true });

    return () => {
      drawer.close();
      root.style.overflow = previousOverflow;
    };
  }, [isMobileMenuOpen, isMobile, closeMobileMenu]);

  return (
    <nav
      id="site-navbar"
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        isScrolled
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

      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        aria-label="Menu główne"
        onCancel={closeMobileMenu}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain border-0 bg-background p-0 text-foreground backdrop:bg-background"
      >
        {isMobileMenuOpen && (
          <div className="flex min-h-full flex-col pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]">
            <div className="flex h-20 shrink-0 items-center justify-between border-b border-border px-4">
              <NavbarLogo onClick={handleSmoothScroll("/")} />
              <button
                type="button"
                aria-label="Zamknij menu"
                onClick={closeMobileMenu}
                className="grid size-11 place-items-center rounded-full bg-secondary"
              >
                <X aria-hidden="true" />
              </button>
            </div>
            <NavbarMobileDrawer />
          </div>
        )}
      </dialog>
    </nav>
  );
};
