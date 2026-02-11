import { useMemo } from "react";
import { UseFormReturn } from "react-hook-form";

import { CONTACT_STEPS_CONFIG } from "@/constants/contact";
import { useSteps } from "@/hooks/contact";
import { useStepRender } from "@/hooks/useStepRender";
import { ContactFormData } from "@/types/types";

export const useContactSteps = (form: UseFormReturn<ContactFormData>) => {
  const stepControls = useSteps(form.trigger, CONTACT_STEPS_CONFIG);

  const stepsContent = useMemo(() => {
    return CONTACT_STEPS_CONFIG.reduce(
      (acc, stepConfig) => {
        acc[stepConfig.step] = stepConfig.component();
        return acc;
      },
      {} as Record<number, React.ReactNode>,
    );
  }, []);

  const { renderStep } = useStepRender(
    stepControls.step,
    stepsContent,
  );

  return {
    stepControls,
    renderStep,
  };
};
