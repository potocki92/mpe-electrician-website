"use client";

import { motion, useReducedMotion } from "motion/react";
import { Phone } from "lucide-react";

import { UniversalButton } from "@/components/UniversalButton";

const PHONE_NUMBER = process.env.NEXT_PUBLIC_CONTACT_TELEPHONE_NUMBER || "";

export const NavbarContactButton = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.a
      href={`tel:${PHONE_NUMBER}`}
      initial={shouldReduceMotion ? false : { opacity: 0, x: 20 }}
      animate={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
      transition={{ delay: 0.5, type: "spring", stiffness: 260, damping: 20 }}
    >
      <UniversalButton
        variant="primary"
        className="relative overflow-hidden group shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 bg-linear-to-r from-primary/80 to-secondary/80 backdrop-blur-sm"
      >
        {/* Kontener dla ikony i tekstu */}
        <div className="flex items-center gap-2 relative z-10">
          <motion.div
            // Ikona pulsuje co 4 sekundy, żeby przyciągnąć wzrok, ale nie irytować
            animate={
              shouldReduceMotion 
              ? undefined 
              : {
                scale: [1, 1.2, 1],
                rotate: [0, -10, 10, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
              repeatDelay: 4,
            }}
          >
            <Phone className="w-4 h-4 fill-current" />
          </motion.div>

          <span className="font-semibold tracking-wide">Zadzwoń teraz</span>
        </div>
      </UniversalButton>
    </motion.a>
  );
};
