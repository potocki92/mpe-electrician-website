"use client";

import { useEffect } from "react";

import { NAVBAR_SCROLL_OFFSET } from "./navbarScrollConfig";

/**
 * Po montażu komponentu przewija stronę do elementu wskazanego w hash URL,
 * uwzględniając wysokość nawigacji.
 */
export const useHashScroll = () => {
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (!hash) return;

      const id = hash.replace("#", "");
      const element = document.getElementById(id);
      if (!element) return;

      const navbar = document.getElementById("site-navbar");
      const navbarHeight = navbar?.offsetHeight ?? 0;

      const position = element.offsetTop - navbarHeight - NAVBAR_SCROLL_OFFSET;

      window.scrollTo({
        top: position,
        behavior: "smooth",
      });
    };

    handleHash();
  }, []);
};
