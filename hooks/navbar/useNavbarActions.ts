"use client";

import { useRouter } from "next/navigation";

import { NAVBAR_SCROLL_OFFSET } from "./navbarScrollConfig";
import { useNavbar } from "./useNavbar";

/**
 * Zwraca akcje nawigacyjne do linków sekcyjnych (smooth scroll + zamykanie menu).
 */
export const useNavbarActions = () => {
  const { closeMobileMenu } = useNavbar();
  const router = useRouter();

  /**
   * Przewija stronę do docelowego elementu po jego id.
   */
  const scrollToTarget = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;

    const navbar = document.getElementById("site-navbar");
    const navbarHeight = navbar?.offsetHeight ?? 0;

    const targetPosition = element.offsetTop - navbarHeight - NAVBAR_SCROLL_OFFSET;

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    });
  };

  /**
   * Handler kliknięcia w link sekcyjny.
   */
  const handleSmoothScroll =
    (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();

      closeMobileMenu();

      const id = href.replace("#", "");
      router.push(`/#${id}`, { scroll: false });

      requestAnimationFrame(() => {
        scrollToTarget(id);
      });
    };

  return { handleSmoothScroll, scrollToTarget };
};
