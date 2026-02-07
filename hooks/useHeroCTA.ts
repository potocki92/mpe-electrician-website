"use client";

import { useState } from "react";
import { useIsMobile } from "@/hooks/useIsMobile";

interface UseHeroCTAOptions {
  contactId?: string;
}

export const useHeroCTA = (
  options: UseHeroCTAOptions = {}
) => {
  const { contactId = "contact" } = options;

  const isMobile = useIsMobile();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleCTA = () => {
    if (isMobile === null) return;

    if (isMobile) {
      setDrawerOpen(true);
      return;
    }

    document
      .getElementById(contactId)
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return {
    isMobile,
    drawerOpen,
    setDrawerOpen,
    handleCTA,
  };
};