"use client";

import { useState } from "react";
import { FormProvider } from "react-hook-form";

import { CONTACT_STEPS_CONFIG } from "@/constants/contact";
import { useZodForm } from "@/hooks/useZodForm";

import { ContactFormLayout } from "./ContactFormLayout";
import {
  ContactFormSchema,
  Step1Schema,
  Step2Schema,
  Step3Schema,
  STEP_DEFAULT_VALUES,
} from "./contactSchema";

/**
 * MultiStepContactForm
 *
 * A multi-step contact form built with:
 * - react-hook-form (form state management)
 * - Zod (step-level and full-schema validation)
 * - A shared global state to persist data across steps
 *
 * Architecture Overview:
 * -------------------------------------------------------
 * 1. The form is divided into multiple steps (Step1, Step2, Step3).
 * 2. Each step uses its own Zod schema to validate only its relevant fields.
 * 3. All form data is stored in a single global state object (`formValues`).
 * 4. When navigating to the next step:
 *    - Current step data is merged into `formValues`
 *    - The active step index is incremented
 * 5. On the final step:
 *    - The complete form is validated using `ContactFormSchema`
 *    - The full dataset is submitted to `/api/contact`
 *
 * Why this approach:
 * -------------------------------------------------------
 * - Prevents data loss when navigating back to previous steps
 * - Ensures the backend always receives the complete form payload
 * - Avoids runtime validation errors caused by partial step data
 * - Keeps validation scoped to the active step for better UX
 *
 * Key Benefits:
 * -------------------------------------------------------
 * ✔ Persistent state across steps
 * ✔ Single source of truth for the entire form
 * ✔ Safe full-schema validation before submission
 * ✔ Easily extendable with additional steps
 *
 * Requirements:
 * -------------------------------------------------------
 * - STEP_DEFAULT_VALUES must contain default values for all steps
 * - CONTACT_STEPS_CONFIG must define the component for each step
 * - useZodForm must support schema-based validation
 *
 * Notes:
 * -------------------------------------------------------
 * - The backend performs final validation for security.
 * - Only the active step is validated on navigation.
 * - The complete dataset is submitted only on the last step.
 */
export const MultiStepContactForm = () => {
  const [step, setStep] = useState(0);

  // 🔥 GLOBALNY STAN CAŁEGO FORMULARZA
  const [formValues, setFormValues] = useState({
    ...STEP_DEFAULT_VALUES[0],
    ...STEP_DEFAULT_VALUES[1],
    ...STEP_DEFAULT_VALUES[2],
  });

  const stepSchemas = [Step1Schema, Step2Schema, Step3Schema];

  const { form, handleSubmit, error } = useZodForm({
    schema: stepSchemas[step],
    defaultValues: formValues, // 🔥 zawsze pełny stan
    submitHandler: async (data) => {
      // zapisujemy aktualny krok do globalnego stanu
      const updatedValues = { ...formValues, ...data };
      setFormValues(updatedValues);

      // jeśli nie ostatni krok → idziemy dalej
      if (step < stepSchemas.length - 1) {
        setStep((prev) => prev + 1);
        return true;
      }

      // 🔥 OSTATNI KROK → wysyłamy CAŁY formularz
      try {
        const parsed = ContactFormSchema.parse(updatedValues);

        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(parsed),
        });

        if (!res.ok) {
          const text = await res.text();
          console.error("API error:", res.status, text);
          return false;
        }

        return true;
      } catch (err) {
        console.error("Submit failed:", err);
        return false;
      }
    },
  });

  const CurrentStepComponent = CONTACT_STEPS_CONFIG[step].component;

  const stepControls = {
    step,
    totalSteps: stepSchemas.length,
    nextStep: () => form.handleSubmit(handleSubmit)(),
    prevStep: () => setStep((prev) => prev - 1),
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
