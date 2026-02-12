import { ZodObject, ZodRawShape } from "zod";

/**
 * Picks a subset of fields from a Zod schema with full type inference.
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