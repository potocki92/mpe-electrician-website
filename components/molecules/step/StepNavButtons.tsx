"use client";
import { ChevronLeft, ChevronRight, Send } from "lucide-react";
import { UseFormReturn } from "react-hook-form";

import { StepButton } from "@/components/atoms/step";
import { ContactFormSchema } from "@/components/organisms/contact-form/contactSchema";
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
  triggerStepFields: (keyof ContactFormSchema)[];
  form: UseFormReturn<ContactFormData>;
}) => {
  const handleNext = async () => {
    if (!onNext) return;
    const fieldsToTrigger = triggerStepFields.filter(
      (f): f is keyof ContactFormData =>
        typeof f === "string" && f in form.getValues(),
    );

    if (!fieldsToTrigger.length) {
      onNext(); // jeśli nie ma pól do walidacji, idź dalej
      return;
    }
    // trigger tylko bieżącego kroku
    const isValid = await form.trigger(fieldsToTrigger);
    if (isValid) onNext();
  };

  return (
    <div className="flex gap-3 items-center">
      {!isFirstStep && (
        <StepButton type="button" variant="outline" onClick={onPrev}>
          <ChevronLeft />
        </StepButton>
      )}

      <StepButton
        type={isLastStep ? "submit" : "button"}
        onClick={isLastStep ? undefined : handleNext}
        isLoading={isSubmitting}
      >
        {isLastStep ? labels.submit : labels.next}
      </StepButton>
    </div>
  );
};
