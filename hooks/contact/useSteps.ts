"use client";
import { useState } from "react";
import { UseFormTrigger } from "react-hook-form";

import { ContactFormData, StepConfig, Steps } from "@/types/types";

export const useSteps = (
  trigger: UseFormTrigger<ContactFormData>,
  stepConfig: StepConfig[],
) => {
  const [step, setStep] = useState<Steps>(Steps.SERVICES);
  const currentStepConfig = stepConfig.find(
    (s) => s.step === step
  )!;

  const nextStep = async () => {
    const isValid = await trigger(
      currentStepConfig.fields
    );

    if (!isValid) return;

    const nextIndex =
      stepConfig.findIndex((s) => s.step === step) + 1;

    const next = stepConfig[nextIndex];
    if (next) setStep(next.step);
  };

  const prevStep = () => {
    const prevIndex =
      stepConfig.findIndex((s) => s.step === step) - 1;

    const prev = stepConfig[prevIndex];
    if (prev) setStep(prev.step);
  };

  return {
    step,
    nextStep,
    prevStep,
    resetSteps: () => setStep(stepConfig[0].step),
    isLastStep: step === stepConfig.at(-1)?.step,
    totalSteps: stepConfig.length,
  };
};
