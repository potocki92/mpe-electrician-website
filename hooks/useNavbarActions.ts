"use client";

import { useNavbar } from "./useNavbar";

export const useNavbarActions = () => {
  const { closeMobileMenu } = useNavbar();

  const handleSmoothScroll = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();

    if (href === "/" || href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const targetId = href.startsWith("#") ? href.substring(1) : href;
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }

    closeMobileMenu();
  };

  return { handleSmoothScroll };
};