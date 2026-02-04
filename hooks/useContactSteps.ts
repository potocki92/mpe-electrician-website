import { CONTACT_STEPS_CONFIG, ContactStep } from "@/constants/contact";
import { ContactFormData } from "@/types/types";
import { useState } from "react";
import { UseFormTrigger } from "react-hook-form";

export const useContactSteps = (trigger: UseFormTrigger<ContactFormData>) => {
  const [step, setStep] = useState<ContactStep>(ContactStep.SERVICES);
  const currentStepConfig = CONTACT_STEPS_CONFIG.find((s) => s.step === step)!;

  const nextStep = async () => {
    const fieldsToValidate = currentStepConfig.fields;
    const isValid = await trigger(fieldsToValidate as any);

    if (isValid) {
      const nextIndex =
        CONTACT_STEPS_CONFIG.findIndex((s) => s.step === step) + 1;
      const next = CONTACT_STEPS_CONFIG[nextIndex];
      if (next) setStep(next.step);
    } else {
      console.log("Walidacja nie przeszła dla:", fieldsToValidate);
    }
  };

  const prevStep = () => {
    const prevIndex =
      CONTACT_STEPS_CONFIG.findIndex((s) => s.step === step) - 1;

    const prev = CONTACT_STEPS_CONFIG[prevIndex];
    if (prev) setStep(prev.step);
  };

  const resetSteps = () => setStep(ContactStep.SERVICES);
  return {
    step,
    nextStep,
    prevStep,
    resetSteps,
    isLastStep: step === CONTACT_STEPS_CONFIG.at(-1)?.step,
    totalSteps: CONTACT_STEPS_CONFIG.length,
  };
};
