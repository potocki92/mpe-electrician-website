"use client";

import type React from "react";

import { StepButton } from "@/components/layout/step/atoms";
import {
  StepContent,
  StepIndicator,
  StepTransition,
} from "@/components/layout/step/molecules";
import { StepRootProps } from "@/components/layout/step/types";
import { StepContext } from "@/context/StepContext";
import { cn } from "@/lib/utils";

/**
 * Główny kontener modułu `Step`, zarządzający kontekstem i kompozycją slotów.
 */
export const StepRoot = <E extends React.ElementType = "section">({
  as,
  children,
  step,
  totalSteps,
  nextStep,
  prevStep,
  canProceed,
  ...props
}: StepRootProps<E>) => {
  const Component = as ?? "section";

  return (
    <StepContext.Provider value={{ step, totalSteps, nextStep, prevStep, canProceed }}>
      <Component
        {...props}
        className={cn(
          "mx-auto border-white/10 rounded-3xl backdrop-blur-sm shadow-2xl flex flex-col gap-5",
          "p-4",
          "md:p-8 md:border",
          "md:min-w-160 md:min-h-200",
        )}
      >
        {children}
      </Component>
    </StepContext.Provider>
  );
};

type StepComponent = typeof StepRoot & {
  Indicator: typeof StepIndicator;
  Transition: typeof StepTransition;
  Button: typeof StepButton;
  Content: typeof StepContent;
};

const Step = StepRoot as StepComponent;

Step.Indicator = StepIndicator;
Step.Transition = StepTransition;
Step.Button = StepButton;
Step.Content = StepContent;

export { Step };
