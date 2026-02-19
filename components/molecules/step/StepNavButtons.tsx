"use client";
import { ChevronLeft } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { UseFormReturn } from "react-hook-form";

import { UniversalButton } from "@/components/UniversalButton";
import { ContactFormData } from "@/types/types";

export const StepNavButtons = ({
  isFirstStep,
  isLastStep,
  isSubmitting,
  onPrev,
  onNext,
  labels,
  triggerStepFields,
  form,
}: {
  isFirstStep: boolean;
  isLastStep: boolean;
  isSubmitting: boolean;
  onPrev: () => void;
  onNext?: () => void;
  labels: { next: string; submit: string };
  triggerStepFields: (keyof ContactFormData)[];
  form: UseFormReturn<ContactFormData>;
}) => {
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
      await form.handleSubmit(onNext as any)();
    } else {
      if (onNext) onNext();
    }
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
        animate={{
          width: isFirstStep ? "100%" : "calc(100% - 3rem)",
        }}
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
