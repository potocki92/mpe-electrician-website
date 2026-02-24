import type React from "react";

/**
 * Wspólne propsy komponentu bazowego `StepRoot`.
 */
export type StepRootProps<E extends React.ElementType> = {
  as?: E;
  children?: React.ReactNode;
  step: number;
  totalSteps: number;
  nextStep: () => void;
  prevStep: () => void;
  resetSteps?: () => void;
  isLastStep?: boolean;
  currentStepConfig?: unknown;
  canProceed?: boolean;
} & Omit<React.ComponentPropsWithoutRef<E>, "as" | "children">;
