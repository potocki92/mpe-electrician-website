"use client";

import { AnimatePresence, motion } from "motion/react";
import { HTMLAttributes } from "react";

/**
 * Propsy animowanego przejścia pomiędzy krokami formularza.
 */
interface StepTransitionProps extends HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  stepKey: number;
}

/**
 * Zapewnia animowane wejście/wyjście treści przy zmianie kroku.
 */
export const StepTransition = ({
  children,
  stepKey,
  className,
}: StepTransitionProps) => (
  <AnimatePresence mode="wait" initial={false}>
    <motion.div
      key={stepKey}
      initial={{ opacity: 0, x: 15, scale: 0.98 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: -15, scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={className ?? "w-full"}
    >
      {children}
    </motion.div>
  </AnimatePresence>
);
