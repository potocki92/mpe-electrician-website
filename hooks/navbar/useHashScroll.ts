"use client";

import { useEffect } from "react";

import { NAVBAR_SCROLL_OFFSET } from "./navbarScrollConfig";

/**
 * Po montażu komponentu przewija stronę do elementu wskazanego w hash URL,
 * uwzględniając wysokość nawigacji.
 */
export const useHashScroll = () => {
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;

    const timer = setTimeout(() => {
      const id = hash.replace("#", "");
      const element = document.getElementById(id);
      if (!element) return;

      const navbar = document.getElementById("site-navbar");
      const navbarHeight = navbar?.offsetHeight ?? 0;

      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const position = elementPosition - navbarHeight - NAVBAR_SCROLL_OFFSET;

      window.scrollTo({
        top: position,
        behavior: "auto", // Przy starcie strony lepiej "auto"
      });
    }, 100);

    return () => clearTimeout(timer);
  }, []);
};
