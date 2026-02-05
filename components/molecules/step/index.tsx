"use client";
import { StepButton } from "@/components/atoms/step/Button";
import { Title } from "@/components/atoms/step/StepTitle";
import { StepNavigation } from "./StepNavigation";
import { StepIndicator } from "./StepIndicator";
import { StepContent } from "./StepContent";
import { StepTransition } from "./StepTransition";
import { StepContextType } from "@/types/types";
import { StepContext } from "@/context/StepContext";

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
        className="max-w-2xl mx-auto p-8 mb-15 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-sm shadow-2xl"
      >
        {children}
      </Component>
    </StepContext.Provider>
  );
};

type StepComponent = typeof StepRoot & {
  Navigation: typeof StepNavigation;
  Indicator: typeof StepIndicator;
  Title: typeof Title;
  Transition: typeof StepTransition;
  Button: typeof StepButton;
  Content: typeof StepContent;
};

const Step = StepRoot as StepComponent;

Step.Navigation = StepNavigation;
Step.Indicator = StepIndicator;
Step.Transition = StepTransition;
Step.Title = Title;
Step.Button = StepButton;
Step.Content = StepContent;

export { Step };
