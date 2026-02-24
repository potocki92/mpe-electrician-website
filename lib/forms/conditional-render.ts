import type { ContactFormData } from "@/components/features/contact/contact_form/types";
import { FormFieldConfig } from "@/types/form-fields";

/**
 * Określa, czy pole formularza powinno zostać wyrenderowane na podstawie
 * zdefiniowanych zależności (`dependsOn`) i aktualnych wartości formularza.
 *
 * Obsługiwane operatory:
 * - `equals`
 * - `notEquals`
 * - `includes` (dla pól tablicowych)
 * - `exists`
 *
 * @param field - Konfiguracja pola wraz z opcjonalnymi warunkami renderowania.
 * @param values - Częściowy model danych formularza (stan bieżący).
 * @returns `true`, jeśli pole spełnia wszystkie warunki lub nie ma zależności.
 */
export const shouldRenderField = (
  field: FormFieldConfig,
  values: Partial<ContactFormData>
): boolean => {
  if (!field.dependsOn?.length) return true;

  return field.dependsOn.every((cond) => {
    const currentValue = values[cond.field];
    switch (cond.operator) {
      case "equals":
        return currentValue === cond.value;
      case "notEquals":
        return currentValue !== cond.value;
      case "includes":
        return Array.isArray(currentValue) && currentValue.some((item) => item === cond.value);
      case "exists":
        return Boolean(currentValue);
      default:
        return true;
    }
  });
};
