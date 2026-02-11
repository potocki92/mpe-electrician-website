import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import z, { ZodObject } from "zod";

import { buildZodSchema, ContactFormData, FormFieldConfig, Lead, RawStepConfig, Service, ServiceType, StepConfig } from "@/types/types";


export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function activeLeadsCount(leads: Lead[]) {
  return leads.filter((lead) => lead.status !== "archived").length;
}

export function formatDate(dateString: string) {
  const date = new Date(dateString);
  return date.toLocaleString("pl-PL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export const trackContactStep = (step: StepConfig) => {
  if (typeof window === "undefined") return;

  window.dataLayer?.push({
    event: "contact_step_view",
    step,
  });
};

export const trackContactSubmit = () => {
  if (typeof window === "undefined") return;

  window.dataLayer?.push({
    event: "contact_submit_success",
  });
};

export type CollisionResult = {
  hasCollision: boolean;
  conflictingIds: string[];
};

export function detectServiceCollision(
  service: Service,
  selectedServices: string[],
  services: Service[],
): CollisionResult {
  const isPackage = service.type === ServiceType.COMPLEX;

  if (selectedServices.length === 0) {
    return { hasCollision: false, conflictingIds: [] };
  }

  // 📦 pakiet koliduje ze WSZYSTKIM
  if (isPackage) {
    return {
      hasCollision: true,
      conflictingIds: [...selectedServices],
    };
  }

  // 🔹 single koliduje tylko z pakietami
  const conflictingPackages = selectedServices.filter((id) => {
    const selected = services.find((s) => s.id === id)
    return selected?.type === ServiceType.COMPLEX;
  });

  return {
    hasCollision: conflictingPackages.length > 0,
    conflictingIds: conflictingPackages,
  };
}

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
        return Array.isArray(currentValue)
          ? currentValue.includes(cond.value)
          : false;
      case "exists":
        return Boolean(currentValue);
      default:
        return true;
    }
  });
}

export const getStepSchema = (
  step: RawStepConfig
) => {
  return buildZodSchema(step.fields);
}

export const pickStepSchema = <
  T extends ZodObject<any>
>(schema: T, fields: readonly (keyof z.infer<T>)[]) => {
  return schema.pick(
    Object.fromEntries(
      fields.map((f) => [f, true])
    ) as Record<string, true>
  );
}

/**
 * Creates a debounced version of a function.
 *
 * @param fn - Function to debounce
 * @param delay - Delay in milliseconds
 * @returns Debounced function
 */
export const debounce = <T extends (...args: any[]) => void>(
  fn: T,
  delay: number
) => {
  let timer: ReturnType<typeof setTimeout>;

  return (...args: Parameters<T>) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn(...args);
    }, delay);
  };
};

/**
 * Generates a WhatsApp chat link.
 *
 * @param phoneNumber - Phone number in international format (without + or spaces)
 * @param message - Pre-filled message for the WhatsApp chat
 * @returns A fully formatted WhatsApp URL
 *
 * @example
 * const link = getWhatsAppLink("48123123123", "Hello!");
 */
export const getWhatsAppLink = (
  phoneNumber: string,
  message: string
): string => {
  if (!phoneNumber) {
    throw new Error("WhatsApp phone number is required");
  }

  const sanitizedNumber = phoneNumber.replace(/\D/g, "");

  return `https://wa.me/${sanitizedNumber}?text=${encodeURIComponent(
    message
  )}`;
};

/**
 * Returns a WhatsApp link using environment-configured phone number.
 *
 * @param message - Optional custom message
 * @returns WhatsApp URL
 */
export const getDefaultWhatsAppLink = (
  message: string = "Dzień dobry! Chciałbym zapytać o usługi elektryczne MPE."
): string => {
  const number = process.env.NEXT_PUBLIC_CONTACT_TELEPHONE_NUMBER;

  if (!number) {
    throw new Error(
      "NEXT_PUBLIC_CONTACT_TELEPHONE_NUMBER is not defined in environment variables."
    );
  }

  return getWhatsAppLink(number, message);
};
