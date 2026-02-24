"use client";

import { Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { ComponentProps, ReactNode } from "react";

import { Button } from "@/components/ui/button";

/**
 * Przycisk akcji kroku z animacją i stanem ładowania.
 */
interface StepButtonProps extends ComponentProps<typeof Button> {
  isLoading?: boolean;
  children: ReactNode;
}

/**
 * Renderuje główny CTA dla kroku formularza `Step`.
 */
export const StepButton = ({
  children,
  isLoading,
  className = "",
  disabled,
  ...props
}: StepButtonProps) => (
  <motion.div
    layout
    initial={false}
    animate={{ opacity: 1 }}
    transition={{ type: "spring", stiffness: 400, damping: 30 }}
    className="w-full"
  >
    <Button
      {...props}
      disabled={isLoading || disabled}
      className={`relative overflow-hidden py-4 px-6 rounded-xl font-semibold uppercase text-sm transition-all duration-300 shadow-md hover:shadow-lg flex justify-center items-center ${className}`}
    >
      <motion.div
        layout
        className="flex items-center justify-center gap-2"
        initial={false}
      >
        {isLoading ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>Przetwarzanie...</span>
          </>
        ) : (
          children
        )}
      </motion.div>
    </Button>
  </motion.div>
);
