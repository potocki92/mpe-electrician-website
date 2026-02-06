"use client";
import { memo } from "react";
import { useFormContext } from "react-hook-form";
import { Send } from "lucide-react";
import { StepButton } from "@/components/atoms/step/Button";
import { useStepContext } from "@/context/StepContext";
import { CONTACT_STEPS_CONFIG } from "@/constants/contact";

export const StepNavigation = memo(() => {
  const { step, totalSteps, nextStep, prevStep } = useStepContext();
  const {
    formState: { isSubmitting, isValid },
  } = useFormContext();

  const isFirstStep = step === 1;
  const isLastStep = step === totalSteps;
  const isSubmitDisabled = isSubmitting || !isValid;

  const currentStepConfig = CONTACT_STEPS_CONFIG.find((s) => s.step === step);
  return (
    <div className="flex flex-col-reverse sm:flex-row items-stretch gap-4 mt-8">
      {!isFirstStep && (
        <StepButton
          type="button"
          onClick={prevStep}
          className="flex-1 border-white/10 text-white"
        >Wstecz
        </StepButton>
      )}

      {!isLastStep ? (
        <StepButton
          type="button"
          onClick={nextStep}
          className="flex-1 bg-yellow-500 text-black"
        >
          {currentStepConfig?.ui.nextLabel ?? "Dalej"}
        </StepButton>
      ) : (
        <StepButton
          type="submit"
          isLoading={isSubmitting}
          disabled={isSubmitDisabled}
          className="flex-1 bg-yellow-500 text-black disabled:opacity-50"
        >
          <span className="flex items-center justify-center gap-2">
            <Send className="w-4 h-4" />
          </span>
          {currentStepConfig?.ui.nextLabel ?? "Wyśij"}
        </StepButton>
      )}
    </div>
  );
});

StepNavigation.displayName = "StepNavigation";
