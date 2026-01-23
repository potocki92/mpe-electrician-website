import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().min(2, "Imię i nazwisko musi mieć min. 2 znaki"),
  phone: z.string().min(9, "Numer telefonu jest za krótki"),
  email: z.string().email("Nieprawidłowy adres email"),
  serviceType: z.array(z.string()).min(1, "Wybierz przynajmniej jedną usługę"),
  preferredDate: z.date().optional(),
  message: z.string().optional(),
  photo: z.any().optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
