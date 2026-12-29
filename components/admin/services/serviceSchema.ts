import * as z from "zod";
import { UNITS_ARRAY } from "@/types/types";

export const serviceSchema = z.object({
  title: z.string().trim().min(3, "Tytuł musi mieć min. 3 znaki"),
  description: z.string().trim().min(5, "Opis musi mieć min. 5 znaków"),
  price_from: z.number({ invalid_type_error: "Wpisz cenę" }).finite().min(0, "Cena musi być większa lub równa 0"),
  price_to: z.number({ invalid_type_error: "Wpisz poprawną cenę" }).finite().min(0, "Cena musi być większa lub równa 0").nullable(),
  unit: z.enum(UNITS_ARRAY),
  sort_order: z.number({ invalid_type_error: "Wpisz kolejność" }).int("Wpisz liczbę całkowitą").min(0, "Kolejność nie może być ujemna"),
}).refine(data => data.price_to === null || data.price_to >= data.price_from, { path: ["price_to"], message: "Cena maksymalna nie może być niższa od minimalnej" });

export type ServiceFormData = z.infer<typeof serviceSchema>;
