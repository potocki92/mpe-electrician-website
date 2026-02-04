import { z } from "zod";

export const ContactFormSchema = z.object({
  serviceType: z.array(z.number()).default([]),
  preferredDate: z.date().optional(),
  message: z.string().optional(),
  file: z.any().optional(),
  name: z.string().min(2, "Imię jest wymagane"),
  email: z.string().email("Niepoprawny format email"),
  phone: z.string().min(9, "Numer telefonu jest za krótki"),
  privacyPolicy: z.literal(true, {
    errorMap: () => ({ message: "Musisz zaakceptować politykę" }),
  }),
});
