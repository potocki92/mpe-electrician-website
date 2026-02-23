"use client";

import { MOBILE_MENU_CLOSE_DELAY_MS, NAVBAR_SCROLL_OFFSET } from "./navbarScrollConfig";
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

    if (!element) return;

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

    // Na mobile body ma zablokowany scroll podczas zamykania drawera.
    // Czekamy aż animacja się zakończy i dopiero wtedy przewijamy.
    window.setTimeout(() => {
      scrollToTarget(href);
    }, MOBILE_MENU_CLOSE_DELAY_MS);
  };

  return { handleSmoothScroll };
};
