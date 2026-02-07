"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { useWhatsAppLink } from "@/hooks/useWhatsAppLink";
import { useIsMobile } from "@/hooks/useIsMobile"; // Twój hook
import { WhatsAppIcon, WhatsAppLabel } from "@/components/whatsapp/atoms";

export const WhatsAppButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isInputFocused, setIsInputFocused] = useState(false);
  const isMobile = useIsMobile();
  const { getLink } = useWhatsAppLink();

  useEffect(() => {
    // 1. Opóźnienie pojawienia się przycisku
    const timer = setTimeout(() => setIsVisible(true), 2000);

    // 2. Wykrywanie focusu na polach tekstowych (ukrywanie przycisku)
    const handleFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) {
        setIsInputFocused(true);
      }
    };

    const handleFocusOut = () => {
      setIsInputFocused(false);
    };

    window.addEventListener("focusin", handleFocusIn);
    window.addEventListener("focusout", handleFocusOut);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("focusin", handleFocusIn);
      window.removeEventListener("focusout", handleFocusOut);
    };
  }, []);

  // Nie renderuj nic na desktopie LUB gdy isMobile jest jeszcze null (hydracja)
  if (!isMobile) return null;

  const handleClick = () => {
    window.open(getLink(), "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className={cn(
        "fixed bottom-6 right-6 z-50 flex items-center gap-3",
        "bg-[#25D366] text-white px-5 py-3.5 rounded-full shadow-xl",
        "hover:bg-[#20BA5C] transition-all duration-300",
        // Logika ukrywania: niewidoczny jeśli isVisible=false LUB gdy użytkownik pisze
        (isVisible && !isInputFocused) 
          ? "opacity-100 translate-y-0 pointer-events-auto" 
          : "opacity-0 translate-y-10 pointer-events-none"
      )}
      aria-label="Kontakt przez WhatsApp"
    >
      <WhatsAppIcon />
      <WhatsAppLabel />
    </button>
  );
};
