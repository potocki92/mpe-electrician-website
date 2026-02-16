"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { CONTACT_STEPS_CONFIG } from "@/constants/contact";

import { ContactFormLayout } from "./ContactFormLayout";
import {
  ContactFormSchema,
  CONTACT_DEFAULT_VALUES,
  CONTACT_STEPS,
} from "./contactSchema";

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
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        console.error("API error");
        return;
      }

      const { lead } = await res.json();
      if (!lead?.id) {
        console.error("Lead ID missing");
        return;
      }

      // Wywołaj email
      await fetch("/api/send-notification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadId: lead.id,
          serviceNames: data.services || [],
        }),
      });

      form.reset();
      setStep(0);
    } catch (err) {
      console.error("Form submission failed", err);
    }
  };

  const CurrentStepComponent = CONTACT_STEPS_CONFIG[step].component;

  return (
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
      onSubmit={onFinalSubmit}
      portalElement={null}
    />
  );
};
