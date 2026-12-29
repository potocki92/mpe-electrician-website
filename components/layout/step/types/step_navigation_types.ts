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
}
