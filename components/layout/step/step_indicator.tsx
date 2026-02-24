"use client";

import { useStepContext } from "@/context/StepContext";

/**
 * Tekstowy wskaźnik postępu aktualnego kroku.
 */
export const StepIndicator = ({ className = "" }: { className?: string }) => {
  const { step, totalSteps } = useStepContext();

  return (
    <p className={`text-sm text-muted-foreground ${className}`}>
      Krok {step + 1} z {totalSteps}
    </p>
  );
};
