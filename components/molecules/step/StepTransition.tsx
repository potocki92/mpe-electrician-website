"use client";

import { motion, AnimatePresence } from "motion/react";

interface StepTransitionProps {
  children: React.ReactNode;
  stepKey: number;
}

export const StepTransition = ({ children, stepKey }: StepTransitionProps) => {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={stepKey}
        // Delikatne przesunięcie (y zamiast x często lepiej wygląda na mobile) 
        // i skalowanie na starcie (0.98) daje efekt głębi
        initial={{ opacity: 0, x: 15, scale: 0.98 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={{ opacity: 0, x: -15, scale: 0.98 }}
        transition={{ 
          type: "spring",
          stiffness: 300,
          damping: 30,
        }}
        className="w-full"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};
