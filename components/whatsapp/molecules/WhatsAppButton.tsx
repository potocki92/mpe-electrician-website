"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react"; // Zmiana na nową bibliotekę 'motion'
import { cn } from "@/lib/utils";
import { useWhatsAppLink } from "@/hooks/useWhatsAppLink";
import { useIsMobile } from "@/hooks/useIsMobile";
import { WhatsAppIcon, WhatsAppLabel } from "@/components/whatsapp/atoms";

export const WhatsAppButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHiddenBySection, setIsHiddenBySection] = useState(false);
  const isMobile = useIsMobile();
  const { getLink } = useWhatsAppLink();

  useEffect(() => {
    // 1. Timer startowy
    const timer = setTimeout(() => setIsVisible(true), 2000);

    // 2. Observer dla sekcji kontaktu
    const observer = new IntersectionObserver(
      ([entry]) => setIsHiddenBySection(entry.isIntersecting),
      { threshold: 0.1, rootMargin: "0px 0px -100px 0px" } 
    );

    const contactSection = document.getElementById("contact-form-section");
    if (contactSection) observer.observe(contactSection);

    return () => {
      clearTimeout(timer);
      if (contactSection) observer.unobserve(contactSection);
    };
  }, []);

  // Przycisk tylko dla mobile
  if (isMobile === false) return null;

  const shouldShow = isVisible && !isHiddenBySection;

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.button
          // Styl animations.dev: lekki obrót i "wyskoczenie"
          initial={{ opacity: 0, scale: 0.4, y: 40, rotate: -8 }}
          animate={{ 
            opacity: 1, 
            scale: 1, 
            y: 0, 
            rotate: 0 
          }}
          exit={{ 
            opacity: 0, 
            scale: 0.4, 
            y: 40, 
            rotate: 8,
            transition: { duration: 0.15 } 
          }}
          // Konfiguracja fizyki (Spring)
          transition={{
            type: "spring",
            stiffness: 400, // Wyższa sztywność = szybsza reakcja
            damping: 25,    // Tłumienie zapobiega zbyt długiemu "dygotaniu"
            mass: 1         // Masa obiektu
          }}
          // Interakcje dotykowe (Haptic-like feel)
          whileTap={{ scale: 0.92, rotate: -2 }}
          
          onClick={() => window.open(getLink(), "_blank")}
          className={cn(
            "fixed bottom-6 right-6 z-50 flex items-center gap-3",
            "bg-[#25D366] text-white px-5 py-3.5 rounded-full shadow-2xl",
            "cursor-pointer active:brightness-90"
          )}
          aria-label="Kontakt przez WhatsApp"
        >
          <motion.div
            animate={{ rotate: [0, -10, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, delay: 3 }}
          >
            <WhatsAppIcon />
          </motion.div>
          <WhatsAppLabel />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
