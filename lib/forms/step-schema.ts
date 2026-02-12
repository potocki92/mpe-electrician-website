import { ZodObject, ZodRawShape } from "zod";

import { buildZodSchema, RawStepConfig } from "@/types/types";

/**
 * Builds a Zod schema from step configuration.
 */
export const getStepSchema = <T extends ZodRawShape>(step: RawStepConfig): ZodObject<T> => {
  return buildZodSchema(step.fields) as ZodObject<T>;
};
