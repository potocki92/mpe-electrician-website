import { ContactFormSchema } from "@/components/features/contact/contact_form/contact_schema";
import type { ContactFormValues } from "@/components/features/contact/contact_form/types";
import { createAppError } from "@/lib/error/error.utils";

/**
 * Waliduje payload formularza kontaktowego względem schematu domenowego.
 *
 * @param input - Surowe dane wejściowe (np. body requestu).
 * @returns Zweryfikowane i poprawnie typowane dane formularza.
 * @throws AppError Gdy dane nie spełniają wymagań schematu.
 */
export const validateContact = (input: unknown): ContactFormValues => {
  const result = ContactFormSchema.safeParse(input);

  if (!result.success) {
    throw createAppError({
      registryKey: "INVALID_INPUT",
      userMessage: "Nieprawidłowe dane w formularzu",
      meta: { details: result.error.format() },
    });
  }

  return result.data;
};
