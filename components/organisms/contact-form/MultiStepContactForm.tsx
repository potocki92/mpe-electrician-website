"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { ContactThankYouModal } from "@/components/ContactThankYouModal";
import { CONTACT_STEPS_CONFIG } from "@/constants/contact";
import { useContactSubmit } from "@/hooks/contact";

import { ContactFormLayout } from "./ContactFormLayout";
import {
  CONTACT_DEFAULT_VALUES,
  CONTACT_STEPS,
  ContactFormSchema,
} from "./contactSchema";

type ContactFormValues = z.infer<typeof ContactFormSchema>;

export const MultiStepContactForm = () => {
  const [step, setStep] = useState(0);
  const { onFinalSubmit, isSuccess, resetStatus } = useContactSubmit();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(ContactFormSchema),
    mode: "onChange",
    shouldUnregister: false,
    defaultValues: CONTACT_DEFAULT_VALUES,
  });

  const totalSteps = CONTACT_STEPS.length;
  const isLastStep = step === totalSteps - 1;

  const nextStep = async () => {
    // 1. Walidacja pól tylko dla BIEŻĄCEGO kroku
    const isValid = await form.trigger(CONTACT_STEPS[step].fields);
    if (!isValid) return;

    // 2. Jeśli to NIE jest ostatni krok -> idź dalej i PRZERWIJ funkcję
    if (!isLastStep) {
      setStep((prev) => prev + 1);
      return;
    }

    // 3. Jeśli to JEST ostatni krok -> WYŚLIJ
    const values = form.getValues();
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
    // jeśli data nie jest podana, pobieramy aktualne wartości formularza
    const values = data ?? form.getValues();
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
        onSubmit={handleSubmitWrapper} // hook obsługuje też zwykłe submity
        portalElement={null}
      />

      {/* Modal pokazuje się automatycznie po sukcesie */}
      <ContactThankYouModal
        isOpen={isSuccess}
        onClose={resetStatus} // reset statusu po zamknięciu modalu
      />
    </>
  );
};
