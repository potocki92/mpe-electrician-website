import { useState, useCallback } from "react";
import { ZodError } from "zod";

import { shouldRenderField } from "@/lib/forms/conditional-render";
import { RawStepConfig, buildZodSchema } from "@/types/types";

interface UseStepsOptions<T extends Record<string, any>> {
  steps: readonly RawStepConfig[];
  initialData?: Partial<T>;
  validateOnChange?: boolean; // Opcja: walidacja w czasie rzeczywistym
}

interface UseStepsReturn<T extends Record<string, any>> {
  step: number;
  totalSteps: number;
  nextStep: (currentFormData?: Partial<T>) => Promise<boolean>; // Często walidacja może być asynchroniczna
  prevStep: () => void;
  goToStep: (step: number) => void;
  data: Partial<T>;
  updateData: (newData: Partial<T>) => void; // Zmieniona nazwa na bardziej precyzyjną
  resetSteps: () => void;
  errors: Record<string, string>;
  clearError: (fieldName: keyof T) => void; // Pomocne przy focusie inputa
  isLastStep: boolean;
  visibleFields: RawStepConfig["fields"]; // Zwraca pola dla obecnego kroku
}

export const useSteps = <T extends Record<string, any>>({
  steps,
  initialData = {},
  validateOnChange = false,
}: UseStepsOptions<T>): UseStepsReturn<T> => {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Partial<T>>(initialData);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const totalSteps = steps.length;
  const isLastStep = step === totalSteps - 1;

  // Helper: Pobieranie schematu dla danego kroku
  const getStepSchema = useCallback(
    (index: number) => buildZodSchema(steps[index].fields),
    [steps],
  );

  // Helper: Pobieranie widocznych pól (dla obecnego kroku)
  const getVisibleFields = useCallback(() => {
    return steps[step].fields.filter((f) => shouldRenderField(f, data));
  }, [data, steps, step]);

  // Logika walidacji
  const validateStep = useCallback(
    (stepIndex: number = step, customData?: Partial<T>) => {
      const schema = getStepSchema(stepIndex);

      // Używamy przekazanych danych (świeżych) lub stanu (data)
      const currentData = customData || data;

      const currentFields = steps[stepIndex].fields.filter((f) =>
        shouldRenderField(f, currentData),
      );

      const visibleData: Record<string, any> = {};

      currentFields.forEach((f) => {
        const key = f.name as keyof T;
        if (currentData[key] !== undefined) {
          visibleData[f.name] = currentData[key];
        }
      });

      try {
        schema.parse(visibleData);
        setErrors({});
        return true;
      } catch (err) {
        if (err instanceof ZodError) {
          const formatted: Record<string, string> = {};
          err.errors.forEach((e) => {
            if (e.path[0]) formatted[e.path[0] as string] = e.message;
          });
          setErrors(formatted);
        }
        return false;
      }
    },
    [data, getStepSchema, step, steps],
  );

  // Bezpieczna aktualizacja danych (MERGE zamiast REPLACE)
  const updateData = useCallback(
    (newData: Partial<T>) => {
      setData((prev) => {
        const updated = { ...prev, ...newData };
        return updated;
      });

      // Opcjonalnie: walidacja "live" po zmianie danych
      if (validateOnChange) {
        // Uwaga: tutaj musimy walidować na 'updated', a nie 'data',
        // ale w useCallback nie mamy dostępu do calculated state od razu.
        // Prostsze rozwiązanie: czyszczenie błędów edytowanych pól:
        setErrors((prevErrors) => {
          const newErrors = { ...prevErrors };
          Object.keys(newData).forEach((key) => delete newErrors[key]);
          return newErrors;
        });
      }
    },
    [validateOnChange],
  );

  const nextStep = useCallback(
    async (currentFormData?: Partial<T>) => {
      // Użyj przekazanych danych lub tych ze stanu hooka
      const dataToValidate = currentFormData
        ? { ...data, ...currentFormData }
        : data;

      const isValid = validateStep(step, dataToValidate); // zmodyfikuj validateStep, by przyjmowała dane

      if (!isValid) return false;

      if (step < totalSteps - 1) {
        setStep((s) => s + 1);
      }
      return true;
    },
    [step, data, totalSteps, validateStep],
  );

  const prevStep = useCallback(() => {
    if (step > 0) {
      setStep((s) => s - 1);
      setErrors({}); // Zazwyczaj cofając się chcemy wyczyścić błędy
    }
  }, [step]);

  const goToStep = useCallback(
    (targetStep: number) => {
      // Opcjonalnie: zablokuj skok do przodu jeśli obecny krok nie jest valid
      if (targetStep > step && !validateStep(step)) return;

      if (targetStep >= 0 && targetStep < totalSteps) {
        setStep(targetStep);
        setErrors({});
      }
    },
    [totalSteps, step, validateStep],
  );

  const resetSteps = useCallback(() => {
    setStep(0);
    setData(initialData || {});
    setErrors({});
  }, [initialData]);

  const clearError = useCallback((fieldName: keyof T) => {
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[fieldName as string];
      return newErrors;
    });
  }, []);

  return {
    step,
    totalSteps,
    nextStep,
    prevStep,
    goToStep,
    isLastStep,
    data,
    updateData, // Używaj tego zamiast setData
    resetSteps,
    errors,
    clearError,
    visibleFields: getVisibleFields(), // Zwracamy gotową listę dla UI
  };
};
