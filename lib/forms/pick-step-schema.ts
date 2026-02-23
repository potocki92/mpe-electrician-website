import { ZodObject, ZodRawShape } from "zod";

/**
 * Tworzy podzbiór schematu Zod dla wskazanych pól z zachowaniem inferencji typów.
 *
 * Funkcja pozwala budować warianty walidacji dla konkretnych etapów formularza
 * bez duplikowania pełnej definicji schematu.
 *
 * @template T - Bazowy schemat Zod.
 * @template K - Krotka kluczy pól wybieranych z bazowego schematu.
 * @param schema - Schemat źródłowy, z którego wybierane są pola.
 * @param fields - Lista kluczy pól do zachowania w wyniku.
 * @returns Schemat Zod zawierający wyłącznie wskazane pola.
 */
export function pickStepSchema<
  T extends ZodObject<ZodRawShape>,
  K extends readonly (keyof T["shape"])[]
>(
  schema: T,
  fields: K
) {
  const mask = Object.fromEntries(
    fields.map((key) => [key, true])
  ) as Parameters<typeof schema.pick>[0];

  return schema.pick(mask);
}
