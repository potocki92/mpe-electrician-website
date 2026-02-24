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
    <div className="flex gap-3 items-center w-full relative">
      <AnimatePresence>
        {!isFirstStep && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <UniversalButton
              type="button"
              variant="outline"
              onClick={onPrev}
              className="w-12 flex justify-center"
            >
              <ChevronLeft />
            </UniversalButton>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ width: "100%" }}
        animate={{ width: isFirstStep ? "100%" : "calc(100% - 3rem)" }}
        transition={{ duration: 0.3 }}
      >
        <UniversalButton
          type="button"
          fullWidth
          onClick={handleNext}
          isLoading={isSubmitting}
          className="w-full"
        >
          {isLastStep ? labels.submit : labels.next}
        </UniversalButton>
      </motion.div>
    </div>
  );
};
