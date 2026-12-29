import { z } from "zod";
import type { Service } from "@/types/types";
import snapshot from "./catalog.snapshot.json";

// Only public, active service rows belong in this catalog (never leads or auth data).
export const CATALOG_KEY = "mpe-public-catalog-v2";
const units = ["szt.", "mb.", "kpl.", "usługa", "roboczogodzina"] as const;
const list = z.array(z.string()).nullish().transform((v) => v ?? []);
const price = z.number().finite().nonnegative();
const schema = z.object({
  id: z.string().uuid(), title: z.string().min(1),
  description: z.string().nullish().transform((v) => v ?? ""),
  price_from: price.nullish().transform((v) => v ?? 0), price_to: price.nullish().transform((v) => v ?? null),
  unit: z.enum(units).nullish().transform((v) => v ?? "usługa"),
  is_active: z.literal(true), sort_order: z.number().int().nullish().transform((v) => v ?? 0),
  type: z.enum(["single", "package", "complex"]).nullish().transform((v) => v ?? "single"),
  is_featured: z.boolean().nullish().transform((v) => v ?? false),
  icon: z.string().nullish().transform((v) => v?.startsWith("/images/") && !v.startsWith("//") ? v : undefined),
  features: list, excludes: list, replaces: list,
});

export function parseCatalog(value: unknown): Service[] {
  const rows = z.array(schema).parse(value) as Service[];
  if (new Set(rows.map((s) => s.id)).size !== rows.length) throw new Error("Duplicate service IDs");
  return rows.sort((a, b) => a.sort_order - b.sort_order);
}

export const bundledCatalog = parseCatalog(snapshot.services);

export function readCachedCatalog(storage: Pick<Storage, "getItem">): Service[] | null {
  try {
    const item = storage.getItem(CATALOG_KEY);
    return item === null ? null : parseCatalog(JSON.parse(item));
  } catch { return null; }
}

export function writeCachedCatalog(storage: Pick<Storage, "setItem">, services: Service[]) {
  try { storage.setItem(CATALOG_KEY, JSON.stringify(services)); } catch { /* Storage is optional. */ }
}

// Complex offers are exclusive; ordinary services may be combined.
export function toggleCatalogService(services: Service[], selected: string[], id: string): string[] {
  const service = services.find((s) => s.id === id);
  if (!service) return selected;
  if (selected.includes(id)) return selected.filter((item) => item !== id);
  if (service.type !== "single") return [id];
  return [...selected.filter((item) => services.some((s) => s.id === item && s.type === "single")), id];
}
