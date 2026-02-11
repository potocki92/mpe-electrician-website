"use client";
import { memo } from "react";
import { useFormContext } from "react-hook-form";

import { StepNavButtons } from "@/components/molecules/step/StepNavButtons";
import { StepTrustBar } from "@/components/molecules/step/StepTrustBar";
import { CONTACT_STEPS_CONFIG } from "@/constants/contact";
import { useStepContext } from "@/context/StepContext";

export const StepNavigation = memo(() => {
  const { step, totalSteps, nextStep, prevStep } = useStepContext();
  const {
    formState: { isSubmitting, isValid },
  } = useFormContext();

  const currentStepConfig = CONTACT_STEPS_CONFIG.find((s) => s.step === step);

  return (
    <div className="w-full space-y-4">
      <StepNavButtons
        isFirstStep={step === 1}
        isLastStep={step === totalSteps}
        isSubmitting={isSubmitting}
        isValid={isValid}
        onPrev={prevStep}
        onNext={nextStep}
        labels={{
          next: currentStepConfig?.ui.nextLabel ?? "Kontynuuj",
          submit: currentStepConfig?.ui.submitLabel ?? "Wyślij",
        }}
      />
      <StepTrustBar />
    </div>
  );
});

StepNavigation.displayName = "StepNavigation";