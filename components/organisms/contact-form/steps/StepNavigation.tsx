"use client";
import { memo } from "react";
import { useFormContext } from "react-hook-form";

import { StepNavButtons } from "@/components/layout/step/molecules/step_nav_buttons";
import { StepTrustBar } from "@/components/layout/step/molecules/step_trust_bar";
import { REGISTRATION_STEPS } from "@/constants/steps";
import { useStepContext } from "@/context/StepContext";
import { FormFieldConfig } from "@/types/form-fields";
import { ContactFormData } from "@/types/types";

export const StepNavigation = memo(() => {
  const { step, totalSteps, nextStep, prevStep } = useStepContext();
  const form = useFormContext<ContactFormData>();

  const currentStepConfig = REGISTRATION_STEPS[step];
  return (
    <div className="w-full space-y-4">
      <StepNavButtons
        isFirstStep={step === 0}
        isLastStep={step === totalSteps - 1}
        onPrev={prevStep}
        onNext={nextStep} // StepNavButtons i tak wywoła trigger
        isSubmitting={form.formState.isSubmitting}
        labels={{
          next: currentStepConfig?.ui.nextLabel ?? "Kontynuuj",
          submit: currentStepConfig?.ui.submitLabel ?? "Wyślij",
        }}
        triggerStepFields={
          currentStepConfig?.fields.map((f: FormFieldConfig) => f.name) || []
        }
        form={form} // <-- przekazujesz cały kontekst, StepNavButtons go używa do trigger()
      />
      <StepTrustBar />
    </div>
  );
});

StepNavigation.displayName = "StepNavigation";
