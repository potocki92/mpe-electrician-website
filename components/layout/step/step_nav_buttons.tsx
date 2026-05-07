"use client";

import { ChevronLeft } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import type { ContactFormData } from "@/components/features/contact/contact_form/types";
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
  triggerStepFields,
  form,
}: StepNavButtonsProps) => {
  const handleNext = async () => {
    const fieldsToTrigger = triggerStepFields.filter(
      (f): f is keyof ContactFormData =>
        typeof f === "string" && f in form.getValues(),
    );

    const isValid = fieldsToTrigger.length
      ? await form.trigger(fieldsToTrigger)
      : true;

    if (!isValid) return;

    if (isLastStep) {
      await form.handleSubmit(onNext as never)();
      return;
    }

    onNext?.();
  };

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
          type="button"
          fullWidth
          onClick={handleNext}
          isLoading={isSubmitting}
        >
          {isLastStep ? labels.submit : labels.next}
        </UniversalButton>
      </div>
    </div>
  );
};
