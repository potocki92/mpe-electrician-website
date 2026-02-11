import { useMemo } from "react";
import { UseFormReturn } from "react-hook-form";

import { CONTACT_STEPS_CONFIG } from "@/constants/contact";
import { useSteps } from "@/hooks/contact";
import { useStepRender } from "@/hooks/useStepRender";
import { ContactFormData } from "@/types/types";

export const useContactSteps = (form: UseFormReturn<ContactFormData>) => {
  const stepControls = useSteps(form.trigger, CONTACT_STEPS_CONFIG);

  const stepsContent = useMemo(
    () =>
      Object.fromEntries(
        CONTACT_STEPS_CONFIG.map((s) => [
          s.step,
          s.component({
            register: form.register,
            errors: form.formState.errors,
          }),
        ]),
      ),
    [form.register, form.formState.errors],
  );

  const { renderStep } = useStepRender(stepControls.step, stepsContent);

  return {
    stepControls,
    renderStep,
  };
};
