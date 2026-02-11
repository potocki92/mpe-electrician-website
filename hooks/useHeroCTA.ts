"use client";

import { useState, MouseEvent } from "react";

import { useIsMobile } from "@/hooks/useIsMobile";
import { trackEvent } from "@/lib/analytics/track";

interface UseHeroCTAOptions {
  contactId?: string;
}

export const useHeroCTA = (options: UseHeroCTAOptions = {}) => {
  const { contactId = "contact" } = options;
  const isMobile = useIsMobile();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleCTA = (e: MouseEvent) => {
    if (isMobile === null) return;

    trackEvent({
      event: "cta_click",
      page: window.location.pathname,
      device: isMobile ? "mobile" : "desktop",
    });

    if (!isMobile) {
      e.preventDefault();
      setDrawerOpen(false);

      const element = document.getElementById(contactId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      setDrawerOpen(true);
    }
  };

  return {
    isMobile,
    drawerOpen,
    setDrawerOpen,
    handleCTA,
  };
};
