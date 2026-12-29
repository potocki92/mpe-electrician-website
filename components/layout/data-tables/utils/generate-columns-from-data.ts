import { BaseDataRow } from "@/components/layout/data-tables/primitives/types";
import { DataColumn } from "@/components/layout/data-tables/subcomponents/types";

/**
 * Rekurencyjnie spłaszcza zagnieżdżony obiekt do kluczy w notacji kropkowej.
 *
 * Przykład:
 * `{ user: { name: "Jan" } }` -> `{ "user.name": "Jan" }`
 *
 * @param obj Obiekt wejściowy do spłaszczenia.
 * @param prefix Prefiks klucza używany rekurencyjnie.
 * @returns Obiekt płaski z kluczami w notacji dot-notation.
 */
const flattenObject = (
  obj: Record<string, unknown>,
  prefix = "",
): Record<string, unknown> => {
  return Object.entries(obj).reduce((acc, [key, value]) => {
    const newKey = prefix ? `${prefix}.${key}` : key;

    if (typeof value === "object" && value !== null && !Array.isArray(value)) {
      Object.assign(acc, flattenObject(value as Record<string, unknown>, newKey));
    } else {
      acc[newKey] = value;
    }

    return acc;
  }, {} as Record<string, unknown>);
};

/**
 * Generuje definicje kolumn tabeli na podstawie przykładowego rekordu danych.
 *
 * Funkcja:
 * - spłaszcza obiekt wejściowy,
 * - pomija pole `id`,
 * - tworzy nagłówek przez `toUpperCase()` klucza.
 *
 * @template T Typ rekordu wejściowego.
 * @param sample Przykładowy rekord używany do inferencji struktury.
 * @returns Tablica definicji kolumn (`DataColumn<T>[]`).
 */
export const generateColumnsFromData = <T extends BaseDataRow>(sample: T): DataColumn<T>[] => {
  const flat = flattenObject(sample);

  return Object.keys(flat)
    .filter((key) => key !== "id")
    .map((key) => ({
      key: key as keyof T & string,
      render: (row: T) => {
        const value = flattenObject(row)[key];
        return String(value ?? "-");
      },
      header: key.toUpperCase(),
    }));
};
