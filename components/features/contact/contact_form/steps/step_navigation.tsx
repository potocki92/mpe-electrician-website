"use client";
import { memo } from "react";
import { StepNavButtons } from "@/components/layout/step/step_nav_buttons";
import { StepTrustBar } from "@/components/layout/step/step_trust_bar";
import { useStepContext } from "@/context/StepContext";
import { REGISTRATION_STEPS } from "../../constants/steps";

export const StepNavigation = memo(({ isBusy = false }: { isBusy?: boolean }) => {
  const { step, totalSteps, nextStep, prevStep } = useStepContext();
  const current = REGISTRATION_STEPS[step];
  return <div className="w-full space-y-4">
    <StepNavButtons isFirstStep={step === 0} isLastStep={step === totalSteps - 1}
      onPrev={prevStep} onNext={nextStep} isSubmitting={isBusy}
      labels={{ next: current?.ui.nextLabel ?? "Kontynuuj", submit: current?.ui.submitLabel ?? "Wyślij" }} />
    <StepTrustBar />
  </div>;
});
StepNavigation.displayName = "StepNavigation";
