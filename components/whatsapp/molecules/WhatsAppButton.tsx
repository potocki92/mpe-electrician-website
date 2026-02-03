"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { useWhatsAppLink } from "@/hooks/useWhatsAppLink";
import { WhatsAppIcon, WhatsAppLabel } from "@/components/whatsapp/atoms";

export const WhatsAppButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { getLink } = useWhatsAppLink();

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleClick = () => {
    window.open(getLink(), "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className={cn(
        "fixed bottom-6 right-6 z-50 flex items-center gap-3",
        "bg-[#25D366] text-white px-5 py-3.5 rounded-full shadow-xl",
        "hover:bg-[#20BA5C] hover:scale-105 transition-all duration-300",
        "cursor-pointer",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      )}
      aria-label="Kontakt przez WhatsApp"
    >
      <WhatsAppIcon />
      <WhatsAppLabel />
    </button>
  );
}