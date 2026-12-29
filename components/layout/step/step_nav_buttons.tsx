"use client";

import { ChevronLeft } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import type { StepNavButtonsProps } from "@/components/layout/step/types";
import { UniversalButton } from "@/components/UniversalButton";

/**
 * Przyciski nawigacji formularza krokowego (wstecz/dalej/wyślij).
 */
export const StepNavButtons = ({
  isFirstStep,
  isLastStep,
  isSubmitting,
  onPrev,
  onNext,
  labels,
}: StepNavButtonsProps) => {

  return (
    <div className="flex gap-3 items-stretch w-full relative">
      <AnimatePresence initial={false}>
        {!isFirstStep && (
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "3rem" }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.3 }}
            className="shrink-0 overflow-hidden"
          >
            <UniversalButton
              type="button"
              variant="outline"
              onClick={onPrev}
              disabled={isSubmitting}
              className="w-12 px-0"
              aria-label="Cofnij do poprzedniego kroku"
            >
              <ChevronLeft />
            </UniversalButton>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1 min-w-0">
        <UniversalButton
          type="submit"
          fullWidth
          onClick={(event) => { event.preventDefault(); onNext?.(); }}
          isLoading={isSubmitting}
        >
          {isLastStep ? labels.submit : labels.next}
        </UniversalButton>
      </div>
    </div>
  );
};
