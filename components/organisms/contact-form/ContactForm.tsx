"use client";

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";

import { Form } from "@/components/molecules/form";
import { REGISTRATION_STEPS } from "@/constants/steps";
import { useSteps } from "@/hooks/contact";
import { ContactFormData } from "@/types/types";

import { ContactFormLayout } from "./ContactFormLayout"; 

const defaultValues: Partial<ContactFormData> = {
  clientType: "private",
  services: [],
  privacyPolicy: false,
};

export const ContactForm = () => {
  const [portalNode, setPortalNode] = useState<HTMLElement | null>(null);

  const {
    step,
    totalSteps,
    nextStep,
    prevStep,
    isLastStep,
    visibleFields,
    errors: stepErrors,
  } = useSteps<ContactFormData>({
    steps: REGISTRATION_STEPS,
  });

  const methods = useForm<ContactFormData>({
    mode: "onChange",
    defaultValues: defaultValues,
  });

  const { register, handleSubmit, setError } = methods;

  // Znajdź element portalu (opcjonalnie, jeśli go używasz np. w modalach)
  useEffect(() => {
  const node = document.getElementById("form-navigation-portal");
  if (node && portalNode !== node) { // Dodaj warunek, żeby nie ustawiać tego samego stanu
    setPortalNode(node);
  }
}, [portalNode]); // React będzie wiedział, że ma nie zapętlać

  const onStepSubmit = async (formData: ContactFormData) => {
    // Przekazujemy formData do walidacji w useSteps
    const isValid = await nextStep(formData);

    if (!isValid) {
      // Mapujemy błędy z hooka do RHF, aby FieldWrapper mógł je wyświetlić
      Object.entries(stepErrors).forEach(([key, message]) => {
        setError(key as any, {
          type: "manual",
          message: message as string,
        });
      });
      return;
    }

    if (isValid && isLastStep) {
      console.log("FINAL SUBMIT:", formData);
      // Tutaj logika wysyłki do API
    }
  };

  const currentStepConfig = REGISTRATION_STEPS[step];

  // Renderowanie pól formularza dla bieżącego kroku
  const renderFields = (
    <div className="space-y-4">
      {/* HEADER MOŻESZ ZOSTAWIĆ TUTAJ LUB W LAYOUCIE */}
      <div className="mb-6">
        <h2 className="text-xl font-bold">{currentStepConfig.title}</h2>
        <p className="text-sm text-neutral-400">
          {currentStepConfig.description}
        </p>
      </div>

      {visibleFields.map((field) => (
        <div key={field.id}>
          {/* UŻYJ BEZPOŚREDNIEGO IMPORTU KOMPONENTU */}
          <Form.Field
            field={field}
            register={register}
            // Ważne: RHF trzyma błędy w formState.errors
            errors={methods.formState.errors}
          />
        </div>
      ))}
    </div>
  );

  return (
    <ContactFormLayout
      form={methods}
      onSubmit={handleSubmit(onStepSubmit)}
      portalElement={portalNode}
      stepControls={{
        step,
        totalSteps,
        nextStep: handleSubmit(onStepSubmit),
        prevStep,
        isLastStep,
      }}
      renderStep={renderFields}
    />
  );
};
