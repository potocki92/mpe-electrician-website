"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useState } from "react";
import { useForm, DefaultValues, FieldPath, FieldValues } from "react-hook-form";
import { ZodType, infer as zInfer } from "zod";

interface StepConfig<TFormValues extends FieldValues> {
  fields: FieldPath<TFormValues>[];
}

interface UseMultiStepFormOptions<TSchema extends ZodType<any, any>> {
  schema: TSchema;
  steps: StepConfig<zInfer<TSchema>>[];
  defaultValues: DefaultValues<zInfer<TSchema>>;
  onSubmit: (data: zInfer<TSchema>) => Promise<void>;
}

export function useMultiStepForm<TSchema extends ZodType<any, any>>({
  schema,
  steps,
  defaultValues,
  onSubmit,
}: UseMultiStepFormOptions<TSchema>) {
  type FormValues = zInfer<TSchema>;

  const [step, setStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onChange",
    shouldUnregister: false, // KLUCZOWE
    defaultValues,
  });

  const totalSteps = steps.length;
  const isLastStep = step === totalSteps - 1;

  const nextStep = useCallback(async () => {
    const currentStepFields = steps[step].fields;

    const isValid = await form.trigger(currentStepFields);

    if (!isValid) return;

    if (!isLastStep) {
      setStep((prev) => prev + 1);
      return;
    }

    await form.handleSubmit(async (data) => {
      try {
        setIsSubmitting(true);
        await onSubmit(data);
      } finally {
        setIsSubmitting(false);
      }
    })();
  }, [form, step, steps, isLastStep, onSubmit]);

  const prevStep = useCallback(() => {
    if (step > 0) {
      setStep((prev) => prev - 1);
    }
  }, [step]);

  const reset = useCallback(() => {
    form.reset(defaultValues);
    setStep(0);
  }, [form, defaultValues]);

  return {
    form,
    step,
    totalSteps,
    isLastStep,
    isSubmitting,
    nextStep,
    prevStep,
    reset,
  };
}