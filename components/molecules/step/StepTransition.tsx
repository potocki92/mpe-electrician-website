import { motion, AnimatePresence } from "motion/react";

interface StepTransitionProps {
  children: React.ReactNode;
  stepKey: number;
}

export const StepTransition = ({ children, stepKey }: StepTransitionProps) => {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={stepKey}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="w-full"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};
