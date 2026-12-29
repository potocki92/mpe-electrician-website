"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useServiceContext } from "@/context/ServiceContext";
import { useForm } from "react-hook-form";

import { ContactThankYouModal } from "@/components/ContactThankYouModal";
import { useContactSubmit, useFormDraft } from "@/hooks/contact";

import { CONTACT_STEPS_CONFIG } from "../constants/contact";

import { ContactFormLayout } from "./contact_form_layout";
import {
  CONTACT_DEFAULT_VALUES,
  CONTACT_STEPS,
  ContactFormSchema,
} from "./contact_schema";
import type { ContactFormValues } from "./types";

export const MultiStepContactForm = ({ contactFormClass }: { contactFormClass?: string }) => {
  const [step, setStep] = useState(0);
  const { onFinalSubmit, isSuccess, resetStatus } = useContactSubmit();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(ContactFormSchema),
    mode: "onTouched",
    shouldUnregister: false,
    defaultValues: CONTACT_DEFAULT_VALUES,
  });

  useFormDraft(form);
  const { selectedServices } = useServiceContext();
  useEffect(() => {
    form.setValue("services", selectedServices, { shouldValidate: true });
  }, [form, selectedServices]);

  const totalSteps = CONTACT_STEPS.length;
  const isLastStep = step === totalSteps - 1;

  const nextStep = async () => {
    const fields = CONTACT_STEPS[step]
      .fields as readonly (keyof ContactFormValues)[];
    const isValid = await form.trigger(fields);
    if (!isValid) {
      // Przewiń/ustaw focus na pierwsze błędne pole (ważne na mobile,
      // gdzie błąd może być poza widokiem).
      const firstError = fields.find((field) => form.formState.errors[field]);
      if (firstError) form.setFocus(firstError);
      return;
    }

    if (!isLastStep) {
      setStep((prev) => prev + 1);
      return;
    }

    const values = { ...form.getValues(), services: selectedServices };
    const result = await onFinalSubmit(values);

    if (result?.success) {
      form.reset(CONTACT_DEFAULT_VALUES);
      setStep(0);
    }
  };

  const prevStep = () => {
    if (step > 0) setStep((prev) => prev - 1);
  };

  const CurrentStepComponent = CONTACT_STEPS_CONFIG[step].component;
  const handleSubmitWrapper = async (data?: ContactFormValues) => {
    const values = { ...(data ?? form.getValues()), services: selectedServices };
    return await onFinalSubmit(values);
  };
  return (
    <>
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
        onSubmit={handleSubmitWrapper}
        portalElement={null}
        className={contactFormClass}
      />

      <ContactThankYouModal isOpen={isSuccess} onClose={resetStatus} />
    </>
  );
};
