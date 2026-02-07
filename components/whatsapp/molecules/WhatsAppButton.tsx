"use client";

import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { useWhatsAppLink } from "@/hooks/useWhatsAppLink";
import { useIsMobile } from "@/hooks/useIsMobile";
import { WhatsAppIcon, WhatsAppLabel } from "@/components/whatsapp/atoms";

export const WhatsAppButton = () => {
  const [isHiddenBySection, setIsHiddenBySection] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const isMobile = useIsMobile();
  const { getLink } = useWhatsAppLink();

  useEffect(() => {
    // 1. Czasowe pojawienie się na starcie
    const timer = setTimeout(() => setIsVisible(true), 2000);

    // 2. Logika obserwowania formularza
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Jeśli formularz jest widoczny choćby w 10%, ukrywamy przycisk
        setIsHiddenBySection(entry.isIntersecting);
      },
      { 
        threshold: 0.1,
        // Możesz dodać rootMargin, żeby przycisk znikał chwilę przed dojechaniem do formularza
        rootMargin: "0px 0px -50px 0px" 
      }
    );

    // Szukamy sekcji formularza po ID lub klasie
    const contactSection = document.getElementById("contact-form-section");
    if (contactSection) observer.observe(contactSection);

    return () => {
      clearTimeout(timer);
      if (contactSection) observer.unobserve(contactSection);
    };
  }, []);

  // Całkowita rezygnacja z renderowania na Desktopie
  if (isMobile === false) return null;

  const handleClick = () => {
    window.open(getLink(), "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className={cn(
        "fixed bottom-6 right-6 z-50 flex items-center gap-3",
        "bg-[#25D366] text-white px-5 py-3.5 rounded-full shadow-xl",
        "transition-all duration-500 ease-in-out",
        // Logika: Pokaż tylko jeśli minął timer ORAZ nie jesteśmy w sekcji kontaktu
        (isVisible && !isHiddenBySection) 
          ? "opacity-100 translate-y-0 scale-100" 
          : "opacity-0 translate-y-20 scale-50 pointer-events-none"
      )}
      aria-label="Kontakt przez WhatsApp"
    >
      <WhatsAppIcon />
      <WhatsAppLabel />
    </button>
  );
};
