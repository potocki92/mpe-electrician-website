import type { UseFormReturn } from "react-hook-form";

import type { ContactFormData } from "@/types/types";

/**
 * Etykiety CTA dla nawigacji kroków formularza.
 */
export interface StepNavLabels {
  next: string;
  submit: string;
}

/**
 * Propsy komponentu `StepNavButtons`.
 */
export interface StepNavButtonsProps {
  isFirstStep: boolean;
  isLastStep: boolean;
  isSubmitting: boolean;
  onPrev: () => void;
  onNext?: () => void;
  labels: StepNavLabels;
  triggerStepFields: (keyof ContactFormData)[];
  form: UseFormReturn<ContactFormData>;
}
