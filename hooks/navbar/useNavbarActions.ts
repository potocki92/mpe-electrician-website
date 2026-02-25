"use client";

import { NAVBAR_SCROLL_OFFSET } from "./navbarScrollConfig";
import { useNavbar } from "./useNavbar";

/**
 * Zwraca akcje nawigacyjne do linków sekcyjnych (smooth scroll + zamykanie menu).
 */
export const useNavbarActions = () => {
  const { closeMobileMenu } = useNavbar();

  /**
   * Przewija stronę do docelowego elementu po jego id.
   */
  const scrollToTarget = (id: string) => {
    if (id === "/" || id === "") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      history.replaceState(null, "", "/");
      return;
    }
    const element = document.getElementById(id);
    if (!element) return;

    const navbarHeight = 80;
    const elementPosition =
      element.getBoundingClientRect().top + window.scrollY;
    const offsetPosition =
      elementPosition - navbarHeight - NAVBAR_SCROLL_OFFSET;
    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });

    history.replaceState(null, "", `#${id}`);
  };

  /**
   * Handler kliknięcia w link sekcyjny.
   */
  const handleSmoothScroll =
    (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();

      const id = href.replace("#", "");

      closeMobileMenu();

      setTimeout(() => {
        scrollToTarget(id);
      }, 300);
    };

  return { handleSmoothScroll, scrollToTarget };
};
