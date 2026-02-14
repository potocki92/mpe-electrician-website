import { BaseDataRow } from "@/components/atoms/data-display/types";
import { DataColumn } from "@/components/molecules/data-display/types";

/**
 * Recursively flattens nested objects into dot-notation keys.
 */
const flattenObject = (
  obj: Record<string, unknown>,
  prefix = ""
): Record<string, unknown> => {
  return Object.entries(obj).reduce((acc, [key, value]) => {
    const newKey = prefix ? `${prefix}.${key}` : key;

    if (
      typeof value === "object" &&
      value !== null &&
      !Array.isArray(value)
    ) {
      Object.assign(
        acc,
        flattenObject(value as Record<string, unknown>, newKey)
      );
    } else {
      acc[newKey] = value;
    }

    return acc;
  }, {} as Record<string, unknown>);
}

/**
 * Generates column definitions from a sample row object.
 *
 * Automatically infers column keys based on object structure.
 * Supports nested objects via dot-notation flattening.
 *
 * @template T Row object type
 * @param sample - Example row used to infer structure
 * @returns Array of column definitions
 */
export const generateColumnsFromData = <T extends BaseDataRow>(
  sample: T
): DataColumn<T>[] => {
  const flat = flattenObject(sample);

  return Object.keys(flat)
    .filter((key) => key !== "id")
    .map((key) => ({
      key: key as keyof T,
      header: key.toUpperCase(),
    }));
}