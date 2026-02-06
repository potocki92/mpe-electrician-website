"use client";
import { ContactFormData } from "@/types/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ContactFormSchema } from "./contactSchema";
import { Step } from "@/components/molecules/step";
import { useSteps } from "@/hooks/contact";
import { Form } from "@/components/molecules/form";
import { useStepRender } from "@/hooks/useStepRender";
import { CONTACT_STEPS_CONFIG } from "@/constants/contact";
import { useMemo } from "react";

export const ContactForm = () => {
  const form = useForm<ContactFormData>({
    resolver: zodResolver(ContactFormSchema),
    mode: "onChange",
  });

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

  const { renderStep } = useStepRender(stepControls.step, stepsContent);
  return (
    <>
      <Step {...stepControls}>
        <Step.Indicator />

        <Form form={form} onSubmit={() => console.log("")}>
          <Step.Content>{renderStep()}</Step.Content>
          <Step.Navigation />
        </Form>
      </Step>
    </>
  );
};
