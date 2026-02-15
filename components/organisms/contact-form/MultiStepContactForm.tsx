"use client";

import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { ContactFormLayout } from "./ContactFormLayout";
import { CONTACT_STEPS_CONFIG } from "@/constants/contact";
import { ContactFormSchema, CONTACT_DEFAULT_VALUES, CONTACT_STEPS } from "./contactSchema";

type ContactFormValues = z.infer<typeof ContactFormSchema>;

export const MultiStepContactForm = () => {
  const [step, setStep] = useState(0);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(ContactFormSchema),
    mode: "onChange",
    shouldUnregister: false, // KLUCZOWE
    defaultValues: CONTACT_DEFAULT_VALUES,
  });

  const totalSteps = CONTACT_STEPS.length;
  const isLastStep = step === totalSteps - 1;

  const nextStep = async () => {
    const isValid = await form.trigger(CONTACT_STEPS[step].fields);

    if (!isValid) return;

    if (!isLastStep) {
      setStep((prev) => prev + 1);
      return;
    }

    form.handleSubmit(onFinalSubmit)();
  };

  const prevStep = () => {
    if (step > 0) setStep((prev) => prev - 1);
  };

  const onFinalSubmit = async (data: ContactFormValues) => {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      console.error("API error");
    } else {
      form.reset();
      setStep(0);
    }
  };

  const CurrentStepComponent = CONTACT_STEPS_CONFIG[step].component;

  return (
    <FormProvider {...form}>
      <ContactFormLayout
        form={form}
        stepControls={{
          step,
          totalSteps,
          nextStep,
          prevStep,
          isLastStep,
        }}
        renderStep={<CurrentStepComponent />}
        onSubmit={(e) => e.preventDefault()}
        portalElement={null}
      />
    </FormProvider>
  );
};