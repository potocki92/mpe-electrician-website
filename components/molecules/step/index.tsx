"use client";
import { StepButton } from "@/components/atoms/step/Button";
import { StepContext } from "@/context/StepContext";

import { StepContent } from "./StepContent";
import { StepIndicator } from "./StepIndicator";
import { StepNavigation } from "./StepNavigation";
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
} & Omit<React.ComponentPropsWithoutRef<E>, "as" | "children">;

export const StepRoot = <E extends React.ElementType = "section">({
  as,
  children,
  step,
  totalSteps,
  nextStep,
  resetSteps,
  prevStep,
  isLastStep,
  ...props
}: StepRootProps<E>) => {
  const Component = as ?? "section";
  return (
    <StepContext.Provider value={{ step, totalSteps, nextStep, prevStep }}>
      <Component
        {...props}
        className="md:min-w-140 mx-auto p-8 mb-15 border border-white/10 rounded-3xl backdrop-blur-sm shadow-2xl flex flex-col gap-5"
      >
        {children}
      </Component>
    </StepContext.Provider>
  );
};

type StepComponent = typeof StepRoot & {
  Navigation: typeof StepNavigation;
  Indicator: typeof StepIndicator;
  Transition: typeof StepTransition;
  Button: typeof StepButton;
  Content: typeof StepContent;
};

const Step = StepRoot as StepComponent;

Step.Navigation = StepNavigation;
Step.Indicator = StepIndicator;
Step.Transition = StepTransition;
Step.Button = StepButton;
Step.Content = StepContent;

export { Step };
