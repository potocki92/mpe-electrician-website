"use client";
import { useCatalog } from "@/context/CatalogContext";

/** All public consumers share the same catalog and refresh operation. */
export const useServices = useCatalog;
