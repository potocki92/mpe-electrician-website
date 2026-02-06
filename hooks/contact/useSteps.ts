import { ContactStep } from "@/constants/contact";
import { ContactFormData, StepConfig } from "@/types/types";
import { useState } from "react";
import { UseFormTrigger } from "react-hook-form";

export const useSteps = (
  trigger: UseFormTrigger<ContactFormData>,
  stepConfig: StepConfig[],
) => {
  const [step, setStep] = useState<ContactStep>(ContactStep.SERVICES);
  const currentStepConfig = stepConfig.find((s) => s.step === step)!;

  const nextStep = async () => {
    const fieldsToValidate = currentStepConfig.fields;
    const isValid = await trigger(fieldsToValidate as any);

    if (isValid) {
      const nextIndex = stepConfig.findIndex((s) => s.step === step) + 1;
      const next = stepConfig[nextIndex];
      if (next) setStep(next.step);
    } else {
      console.log("Walidacja nie przeszła dla:", fieldsToValidate);
    }
  };

  const prevStep = () => {
    const prevIndex = stepConfig.findIndex((s) => s.step === step) - 1;

    const prev = stepConfig[prevIndex];
    if (prev) setStep(prev.step);
  };

  const resetSteps = () => setStep(ContactStep.SERVICES);
  return {
    step,
    nextStep,
    prevStep,
    resetSteps,
    isLastStep: step === stepConfig.at(-1)?.step,
    totalSteps: stepConfig.length,
  };
};
