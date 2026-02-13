"use client";

import { useState } from "react";
import { FormProvider } from "react-hook-form";

import { CONTACT_STEPS_CONFIG } from "@/constants/contact";
import { useZodForm } from "@/hooks/useZodForm";

import { ContactFormLayout } from "./ContactFormLayout";
import {
  Step1Schema,
  Step2Schema,
  Step3Schema,
  STEP_DEFAULT_VALUES,
} from "./contactSchema";

export const MultiStepContactForm = () => {
  const [step, setStep] = useState(0);
  const stepSchemas = [Step1Schema, Step2Schema, Step3Schema];

  const { form, handleSubmit, error } = useZodForm({
    schema: stepSchemas[step],
    defaultValues: STEP_DEFAULT_VALUES[step],
    submitHandler: async (data) => {
      if (step < stepSchemas.length - 1) {
        setStep(step + 1);
        return true;
      } else {
        try {
          const res = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
          });

          if (!res.ok) {
            let errorData;
            try {
              errorData = await res.json();
            } catch {
              errorData = await res.text();
            }
            console.error("API error:", res.status, errorData);
            return false;
          }

          return true;
        } catch (err) {
          console.error("Submit failed:", err);
          return false;
        }
      }
    },
  });

  const CurrentStepComponent = CONTACT_STEPS_CONFIG[step].component;

  const stepControls = {
    step,
    totalSteps: stepSchemas.length,
    nextStep: () => form.handleSubmit(handleSubmit)(),
    prevStep: () => setStep(step - 1),
    isLastStep: step === stepSchemas.length - 1,
  };

  return (
    <FormProvider {...form}>
      <ContactFormLayout
        form={form}
        stepControls={stepControls}
        renderStep={
          <CurrentStepComponent
            register={form.register}
            errors={form.formState.errors}
          />
        }
        onSubmit={form.handleSubmit(handleSubmit)}
        portalElement={null}
      />

      {error && <p className="text-red-500 mt-2">{error}</p>}
    </FormProvider>
  );
};
