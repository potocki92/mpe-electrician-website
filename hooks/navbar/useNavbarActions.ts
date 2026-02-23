"use client";

import { NAVBAR_SCROLL_OFFSET } from "./navbarScrollConfig";
import { useNavbar } from "./useNavbar";

export const useNavbarActions = () => {
  const { closeMobileMenu } = useNavbar();

  const scrollToTarget = (href: string) => {
    if (href === "/" || href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const targetId = href.startsWith("#") ? href.substring(1) : href;
    const element = document.getElementById(targetId);

    if (!element) {
      if (href.startsWith("#")) {
        window.location.href = `/${href}`;
      }
      return;
    }

    const navbar = document.getElementById("site-navbar");
    const navbarHeight = navbar?.offsetHeight ?? 0;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.scrollY - navbarHeight - NAVBAR_SCROLL_OFFSET;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  };

  const handleSmoothScroll = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    closeMobileMenu();

    window.requestAnimationFrame(() => {
      scrollToTarget(href);
    });
  };

  return { handleSmoothScroll };
};
