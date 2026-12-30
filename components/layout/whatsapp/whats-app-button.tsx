"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import { useIsMobile } from "@/hooks/useIsMobile";
import { useWhatsAppLink } from "@/hooks/useWhatsAppLink";
import { cn } from "@/lib/utils";

import { WhatsAppIcon, WhatsAppLabel } from "./ui";

/**
 * Komponent `WhatsAppButton`.
 *
 * Pływający przycisk kontaktu WhatsApp przeznaczony dla użytkowników mobilnych.
 * Komponent kontroluje własną widoczność na podstawie timera startowego oraz
 * obserwacji sekcji kontaktowej (`#contact`).
 *
 * Funkcje:
 * - wyświetlanie z animowanym wejściem i wyjściem,
 * - warunkowe renderowanie tylko na urządzeniach mobilnych,
 * - automatyczne ukrywanie podczas widoczności sekcji kontaktu,
 * - otwieranie spersonalizowanego linku WhatsApp w nowej karcie.
 *
 * @returns Element JSX reprezentujący mobilny przycisk WhatsApp.
 */
export const WhatsAppButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHiddenBySection, setIsHiddenBySection] = useState(false);
  const isMobile = useIsMobile();
  const { href } = useWhatsAppLink();

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 2000);

    const observer = new IntersectionObserver(
      ([entry]) => setIsHiddenBySection(entry.isIntersecting),
      { threshold: 0.1, rootMargin: "0px 0px -100px 0px" },
    );

    const contactSection = document.getElementById("contact");
    if (contactSection) observer.observe(contactSection);

    return () => {
      clearTimeout(timer);
      if (contactSection) observer.unobserve(contactSection);
    };
  }, []);

  if (!isMobile || !href) return null;

  const shouldShow = isVisible && !isHiddenBySection;

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.a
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
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "fixed bottom-6 right-6 z-50 flex items-center gap-3",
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
        </motion.a>
      )}
    </AnimatePresence>
  );
};
