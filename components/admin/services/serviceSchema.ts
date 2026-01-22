import * as z from "zod";

export const serviceSchema = z.object({
  title: z.string().min(3, "Tytuł musi mieć min. 3 znaki"),
  description: z.string().min(10, "Opis musi mieć min. 10 znaków"),
  price_display: z.string().min(1, "Podaj cenę lub informację o wycenie"),
});

export type ServiceFormData = z.infer<typeof serviceSchema>;
