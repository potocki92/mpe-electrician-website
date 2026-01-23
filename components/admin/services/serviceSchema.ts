
import { UNITS_ARRAY } from "@/types/types";
import * as z from "zod";

export const serviceSchema = z.object({
  title: z.string().min(3, "Tytuł musi mieć min. 3 znaki"),
  description: z.string().min(5, "Opis musi mieć min. 5 znaków"),
  price_from: z.coerce.number().min(0, "Cena musi być większa lub równa 0"),
  price_to: z.coerce
    .number()
    .min(0, "Cena musi być większa lub równa 0")
    .nullable()
    .optional(),
  unit: z.enum(UNITS_ARRAY),
  sort_order: z.coerce.number().default(0),
});

export type ServiceFormData = z.infer<typeof serviceSchema>;
