/**
 * Kontrakt kontekstu dla wieloetapowego formularza `Step`.
 *
 * Udostępnia stan aktualnego kroku oraz akcje nawigacji między krokami.
 */
export interface StepContextType {
  step: number;
  totalSteps: number;
  nextStep: () => void;
  prevStep: () => void;
  canProceed?: boolean;
  isLastStep?: boolean;
  resetSteps?: () => void;
}
