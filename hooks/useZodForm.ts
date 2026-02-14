"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useState } from "react";
import { useForm, UseFormReturn, DefaultValues } from "react-hook-form";
import { ZodType, infer as zInfer } from "zod";

export interface UseZodFormOptions<TSchema extends ZodType<any, any>> {
  /**
   * Zod validation schema
   */
  schema: TSchema;

  /**
   * Async submit handler
   * Must return true on success
   */
  submitHandler: (data: zInfer<TSchema>) => Promise<boolean>;

  /**
   * Optional default values
   */
  defaultValues?: DefaultValues<zInfer<TSchema>>;

  /**
   * Optional success callback
   */
  onSuccess?: () => void;

  /**
   * Should reset form after successful submission
   * @default true
   */
  resetOnSuccess?: boolean;
}

export interface UseZodFormReturn<TSchema extends ZodType<any, any>> {
  form: UseFormReturn<zInfer<TSchema>>;
  handleSubmit: (data: zInfer<TSchema>) => Promise<void>;
  isSubmitting: boolean;
  error: string | null;
}

/**
 * Generic enterprise-grade form engine
 *
 * Features:
 * - Full Zod integration
 * - Typed schema inference
 * - Async submission handling
 * - Loading state
 * - Error state
 * - Optional reset behavior
 * - Fully reusable
 */
export function useZodForm<TSchema extends ZodType<any, any>>({
  schema,
  submitHandler,
  defaultValues,
  onSuccess,
  resetOnSuccess = true,
}: UseZodFormOptions<TSchema>): UseZodFormReturn<TSchema> {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<zInfer<TSchema>>({
    resolver: zodResolver(schema),
    mode: "onChange",
    shouldUnregister: false,
    defaultValues,
  });

  const handleSubmit = useCallback(
    async (data: zInfer<TSchema>) => {
      setIsSubmitting(true);
      setError(null);

      try {
        const success = await submitHandler(data);

        if (!success) {
          setError("Submission failed. Please try again.");
          return;
        }

        if (resetOnSuccess) {
          form.reset();
        }

        onSuccess?.();
      } catch (err) {
        setError("Unexpected error occurred.");
      } finally {
        setIsSubmitting(false);
      }
    },
    [submitHandler, resetOnSuccess, onSuccess, form]
  );

  return {
    form,
    handleSubmit,
    isSubmitting,
    error,
  };
}
