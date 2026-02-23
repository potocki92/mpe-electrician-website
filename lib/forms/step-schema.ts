import { ZodObject, ZodRawShape } from "zod";

import { buildZodSchema, RawStepConfig } from "@/types/types";

/**
 * Buduje schemat Zod dla pojedynczego kroku formularza na podstawie
 * konfiguracji pól zdefiniowanej w modelu kroku.
 *
 * @template T - Docelowy kształt (`shape`) zwracanego obiektu Zod.
 * @param step - Konfiguracja kroku zawierająca definicje pól formularza.
 * @returns Typowany obiekt `ZodObject` gotowy do walidacji danych kroku.
 */
export const getStepSchema = <T extends ZodRawShape>(step: RawStepConfig): ZodObject<T> => {
  return buildZodSchema(step.fields) as ZodObject<T>;
};
