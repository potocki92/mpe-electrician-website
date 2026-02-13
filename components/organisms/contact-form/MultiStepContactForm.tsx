"use client";

import { useState } from "react";
import { FormProvider } from "react-hook-form";

import { CONTACT_STEPS_CONFIG } from "@/constants/contact";
import { useZodForm } from "@/hooks/useZodForm";

import { ContactFormLayout } from "./ContactFormLayout";
import {
  ContactFormSchema,
  CONTACT_FORM_DEFAULT_VALUES,
} from "./contactSchema";

/**
 * Field groups assigned to each step of the multi-step form.
 *
 * These field arrays are used for step-level validation.
 * Instead of validating the entire schema on each step,
 * we only validate the fields relevant to the current step
 * using `form.trigger(fields)`.
 */
const STEP_FIELDS: (keyof typeof CONTACT_FORM_DEFAULT_VALUES)[][] = [
  ["clientType", "packageId", "services", "location"],
  ["timeline", "preferredDate", "message", "attachments"],
  ["name", "phone", "email", "privacyPolicy"],
];

/**
 * MultiStepContactForm
 *
 * A production-ready multi-step form implementation built with:
 * - react-hook-form
 * - Zod schema validation
 *
 * Architectural principles:
 * - Single global form instance
 * - Single global Zod schema
 * - Step-based validation using `trigger`
 * - No form state reset when navigating between steps
 *
 * This approach ensures:
 * - Persistent form state across steps
 * - Full data submission at the final step
 * - Granular validation per step
 *
 * @component
 * @returns {JSX.Element} Multi-step contact form component
 */
export const MultiStepContactForm = (): JSX.Element => {
  /**
   * Tracks the current step index.
   */
  const [step, setStep] = useState<number>(0);

  /**
   * Initialize the form with:
   * - A single global schema
   * - Global default values
   *
   * Using a single schema prevents form re-initialization
   * and state reset when the step changes.
   */
  const { form, handleSubmit, error } = useZodForm({
    schema: ContactFormSchema,
    defaultValues: CONTACT_FORM_DEFAULT_VALUES,
    submitHandler: async (data) => {
      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });

        if (!response.ok) {
          console.error("API request failed");
          return false;
        }

        return true;
      } catch (err) {
        console.error("Submission error:", err);
        return false;
      }
    },
  });

  /**
   * Handles navigation to the next step.
   *
   * - Validates only the current step fields
   * - If valid, moves to the next step
   * - If on the last step, triggers full form submission
   */
  const nextStep = async (): Promise<void> => {
    const fields = STEP_FIELDS[step];
    const isValid = await form.trigger(fields);

    if (!isValid) return;

    if (step < STEP_FIELDS.length - 1) {
      setStep((prev) => prev + 1);
    } else {
      await form.handleSubmit(handleSubmit)();
    }
  };

  /**
   * Handles navigation to the previous step.
   */
  const prevStep = (): void => {
    setStep((prev) => prev - 1);
  };

  /**
   * Resolves the component associated with the current step.
   */
  const CurrentStepComponent = CONTACT_STEPS_CONFIG[step].component;

  /**
   * Control object passed into the layout step wrapper.
   */
  const stepControls = {
    step,
    totalSteps: STEP_FIELDS.length,
    nextStep,
    prevStep,
    isLastStep: step === STEP_FIELDS.length - 1,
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
