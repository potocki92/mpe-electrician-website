"use client";
import { useStepContext } from "@/context/StepContext";

export const StepIndicator = ({ className = "" }) => {
  const { step, totalSteps } = useStepContext();
  return (
    // <div className={`flex justify-between mb-8 px-2 ${className}`}>
    //   {Array.from({ length: totalSteps }).map((_, i) => (
    //     <ProgressSegment key={i + 1} isActive={i + 1 <= step} />
    //   ))}
    // </div>
    <p className="text-sm text-muted-foreground">
      Krok {step + 1} z {totalSteps}
    </p>
  );
};
