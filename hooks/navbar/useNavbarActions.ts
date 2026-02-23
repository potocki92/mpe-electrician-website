"use client";

import { useNavbar } from "./useNavbar";

const SCROLL_OFFSET = 8;

export const useNavbarActions = () => {
  const { closeMobileMenu } = useNavbar();

  const scrollToTarget = (href: string) => {
    if (href === "/" || href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const targetId = href.startsWith("#") ? href.substring(1) : href;
    const element = document.getElementById(targetId);

    if (!element) return;

    const navbar = document.getElementById("site-navbar");
    const navbarHeight = navbar?.offsetHeight ?? 0;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.scrollY - navbarHeight - SCROLL_OFFSET;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  };

  const handleSmoothScroll = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    closeMobileMenu();

    // Na mobile body ma zablokowany scroll, dopóki drawer jest otwarty.
    // Scroll uruchamiamy po zamknięciu menu, żeby nie gubić nawigacji do sekcji.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        scrollToTarget(href);
      });
    });
  };

  return { handleSmoothScroll };
};
