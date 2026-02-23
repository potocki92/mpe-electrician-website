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

    const navbar = document.getElementById("site-navbar");
    const navbarHeight = navbar?.offsetHeight ?? 0;

    const position =
      element.offsetTop - navbarHeight - NAVBAR_SCROLL_OFFSET;

    window.scrollTo({
      top: position,
      behavior: "smooth",
    });

    // aktualizujemy hash BEZ przeładowania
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

      // czekamy aż drawer się zamknie
      setTimeout(() => {
        scrollToTarget(id);
      }, 200);
    };

  return { handleSmoothScroll, scrollToTarget };
};
