"use client";
import { StepButton } from "@/components/atoms/step/Button";
import { StepContext } from "@/context/StepContext";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { cn } from "@/lib/utils";

import { StepContent } from "./StepContent";
import { StepIndicator } from "./StepIndicator";
import { StepTransition } from "./StepTransition";

type StepRootProps<E extends React.ElementType> = {
  as?: E;
  children?: React.ReactNode;
  step: number;
  totalSteps: number;
  nextStep: () => void;
  prevStep: () => void;
  resetSteps?: () => void;
  isLastStep?: boolean;
  currentStepConfig?: any;
  canProceed?: boolean; // <- dodaj, jeśli potrzebujesz
} & Omit<React.ComponentPropsWithoutRef<E>, "as" | "children">;

export const StepRoot = <E extends React.ElementType = "section">({
  as,
  children,
  step,
  totalSteps,
  nextStep,
  prevStep,
  resetSteps,
  isLastStep,
  currentStepConfig,
  canProceed,
  ...props
}: StepRootProps<E>) => {
  const Component = as ?? "section";

  return (
    <StepContext.Provider
      value={{ step, totalSteps, nextStep, prevStep, canProceed }}
    >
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
