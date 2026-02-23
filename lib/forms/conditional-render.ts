import { FormFieldConfig } from "@/types/form-fields";
import { ContactFormData } from "@/types/types";

/**
 * Determines if a form field should render based on dependency conditions.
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