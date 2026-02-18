import { ContactFormSchema, ContactFormValues } from "@/components/organisms/contact-form/contactSchema";
import { createAppError } from "@/lib/error/error.utils";

/**
 * Walidacja formularza kontaktowego.
 * Rzuca AppError przy niepoprawnych danych.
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