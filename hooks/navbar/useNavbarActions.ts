"use client";

import { useNavbar } from "./useNavbar";

/**
 * useNavbarActions
 * ---------------------------------------------------------------------------
 * Custom React hook that provides helper actions for a Navbar component,
 * including smooth scrolling to page sections and closing the mobile menu.
 *
 * Features:
 * - Smooth scrolling to the top of the page or to elements by ID
 * - Handles both full URLs ("/") and hash links ("#section")
 * - Automatically closes the mobile menu after scrolling
 *
 * @example
 * ```tsx
 * const { handleSmoothScroll } = useNavbarActions();
 *
 * return (
 *   <a href="#about" onClick={handleSmoothScroll("#about")}>
 *     About
 *   </a>
 * );
 * ```
 *
 * @remarks
 * - Must be used in a client component (`"use client"`).
 * - Relies on `useNavbar` for closing mobile menu.
 * - Uses native `window.scrollTo` and `element.scrollIntoView` for smooth scrolling.
 *
 * @returns {{
 *   handleSmoothScroll: (href: string) => (e: React.MouseEvent) => void
 * }}
 * - `handleSmoothScroll`: function that returns an `onClick` handler for smooth scrolling.
 */
export const useNavbarActions = () => {
  const { closeMobileMenu } = useNavbar();

  /**
   * handleSmoothScroll
   * -------------------------------------------------------------------------
   * Returns an onClick handler for smooth scrolling to a target section.
   *
   * @param {string} href - The target link. Can be "/" (top), "#" (top),
   *                        or a hash/id like "#section".
   * @returns {(e: React.MouseEvent) => void} onClick handler
   */
  const handleSmoothScroll = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();

    setTimeout(() => {
      if (href === "/" || href === "#") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const targetId = href.startsWith("#") ? href.substring(1) : href;
        const element = document.getElementById(targetId);
        
        if (element) {
          const navbar = document.getElementById("site-navbar");
          const navbarHeight = navbar?.offsetHeight ?? 0;
          
          // Obliczamy pozycję
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.scrollY - navbarHeight - 8;

          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          });
        }
      }
    }, 10);

    closeMobileMenu();
  };

  return { handleSmoothScroll };
};
