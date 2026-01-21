import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().min(2, "Imię i nazwisko musi mieć min. 2 znaki"),
  phone: z.string().min(9, "Numer telefonu jest za krótki"),
  email: z.string().email("Nieprawidłowy adres email"),
  serviceType: z.string().min(1, "Wybierz rodzaj usługi"),
  preferredDate: z.date().optional(), // Date object dla RHF
  message: z.string().optional(),
  photo: z.any().optional(), // File object
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
