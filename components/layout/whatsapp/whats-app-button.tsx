"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import { useIsMobile } from "@/hooks/useIsMobile";
import { useWhatsAppLink } from "@/hooks/useWhatsAppLink";
import { cn } from "@/lib/utils";

import { WhatsAppIcon, WhatsAppLabel } from "./ui";


export const WhatsAppButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHiddenBySection, setIsHiddenBySection] = useState(false);
  const isMobile = useIsMobile();
  const { getLink } = useWhatsAppLink();

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 2000);

    // Obie sekcje mogą być widoczne jednocześnie na wysokim ekranie.
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setIsHiddenBySection(visible.size > 0);
    });

    document.querySelectorAll("#contact, #hero-quote").forEach((section) => {
      observer.observe(section);
    });

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  if (!isMobile || isHiddenBySection) return null;


  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.4, y: 40, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
          exit={{
            opacity: 0,
            scale: 0.4,
            y: 40,
            rotate: 8,
            transition: { duration: 0.15 },
          }}
          transition={{ type: "spring", stiffness: 400, damping: 25, mass: 1 }}
          whileTap={{ scale: 0.92, rotate: -2 }}
          onClick={() => window.open(getLink(), "_blank")}
          className={cn(
            "fixed bottom-[calc(1.5rem+env(safe-area-inset-bottom))] right-6 z-30 flex items-center gap-3",
            "bg-[#25D366] text-white px-5 py-3.5 rounded-full shadow-2xl",
            "cursor-pointer active:brightness-90",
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
