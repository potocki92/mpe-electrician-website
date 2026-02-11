import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { z, type ZodObject, type ZodRawShape, type ZodTypeAny } from "zod";

import {
  buildZodSchema,
  ContactFormData,
  FormFieldConfig,
  Lead,
  RawStepConfig,
  Service,
  ServiceType,
  StepConfig,
} from "@/types/types";

/**
 * Combines class names with Tailwind merge support.
 */
export const cn = (...inputs: ClassValue[]): string => twMerge(clsx(inputs));

/**
 * Counts active (non-archived) leads.
 */
export const activeLeadsCount = (leads: readonly Lead[]): number =>
  leads.filter((lead) => lead.status !== "archived").length;

/**
 * Formats a date string to Polish locale.
 */
export const formatDate = (dateString: string): string =>
  new Date(dateString).toLocaleString("pl-PL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

/**
 * Tracks a contact step view in dataLayer.
 */
export const trackContactStep = (step: StepConfig): void => {
  if (typeof window === "undefined") return;
  window.dataLayer?.push({ event: "contact_step_view", step });
};

/**
 * Tracks a successful contact form submission.
 */
export const trackContactSubmit = (): void => {
  if (typeof window === "undefined") return;
  window.dataLayer?.push({ event: "contact_submit_success" });
};

/**
 * Result of service collision detection.
 */
export type CollisionResult = Readonly<{
  hasCollision: boolean;
  conflictingIds: readonly string[];
}>;

/**
 * Detects collisions between a selected service and already selected services.
 */
export const detectServiceCollision = (
  service: Service,
  selectedServices: readonly string[],
  services: readonly Service[]
): CollisionResult => {
  const isPackage = service.type === ServiceType.COMPLEX;

  if (!selectedServices.length) return { hasCollision: false, conflictingIds: [] };

  if (isPackage) return { hasCollision: true, conflictingIds: [...selectedServices] };

  const conflictingPackages = selectedServices.filter((id) => {
    const selectedService = services.find((s) => s.id === id);
    return selectedService?.type === ServiceType.COMPLEX;
  });

  return { hasCollision: conflictingPackages.length > 0, conflictingIds: conflictingPackages };
};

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
        return Array.isArray(currentValue) && currentValue.includes(cond.value);
      case "exists":
        return Boolean(currentValue);
      default:
        return true;
    }
  });
};

/**
 * Builds a Zod schema from step configuration.
 */
export const getStepSchema = <T extends ZodRawShape>(step: RawStepConfig): ZodObject<T> => {
  return buildZodSchema(step.fields) as ZodObject<T>;
};

/**
 * Picks a subset of fields from a Zod schema with full type inference.
 */
export const pickStepSchema = <
  T extends ZodObject<ZodRawShape>,
  K extends readonly (keyof z.infer<T>)[]
>(
  schema: T,
  fields: K
): ZodObject<Pick<z.infer<T>, K[number]>> => {
  return schema.pick(
    Object.fromEntries(fields.map((f) => [f, true])) as Record<K[number], true>
  ) as ZodObject<Pick<z.infer<T>, K[number]>>;
};

/**
 * Creates a debounced version of a function.
 */
export const debounce = <T extends (...args: any[]) => void>(fn: T, delay: number) => {
  let timer: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

/**
 * Generates a WhatsApp link for a phone number and message.
 */
export const getWhatsAppLink = (phoneNumber: string, message: string): string => {
  if (!phoneNumber) throw new Error("WhatsApp phone number is required");
  const sanitizedNumber = phoneNumber.replace(/\D/g, "");
  return `https://wa.me/${sanitizedNumber}?text=${encodeURIComponent(message)}`;
};

/**
 * Returns a WhatsApp link using the environment-configured phone number.
 */
export const getDefaultWhatsAppLink = (
  message = "Dzień dobry! Chciałbym zapytać o usługi elektryczne MPE."
): string => {
  const number = process.env.NEXT_PUBLIC_CONTACT_TELEPHONE_NUMBER;
  if (!number)
    throw new Error(
      "NEXT_PUBLIC_CONTACT_TELEPHONE_NUMBER is not defined in environment variables."
    );
  return getWhatsAppLink(number, message);
};
