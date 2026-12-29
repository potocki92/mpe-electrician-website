"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { bundledCatalog, parseCatalog, readCachedCatalog, writeCachedCatalog } from "@/lib/services/catalog";
import { getServices } from "@/lib/supabase/services-queries";
import type { Service } from "@/types/types";

type CatalogStatus = "loading" | "live" | "fallback";
interface CatalogValue {
  services: Service[];
  packages: Service[];
  singles: Service[];
  status: CatalogStatus;
  isLoading: boolean;
  refresh: () => void;
}
const CatalogContext = createContext<CatalogValue | undefined>(undefined);

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [services, setServices] = useState<Service[]>(bundledCatalog);
  const [status, setStatus] = useState<CatalogStatus>("loading");
  const request = useRef<AbortController | null>(null);

  const refresh = useCallback(async () => {
    if (request.current) return;
    const controller = new AbortController();
    request.current = controller;
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const rows = parseCatalog(await getServices(controller.signal));
      if (request.current !== controller) return;
      setServices(rows); // An intentionally empty catalog is a valid result.
      setStatus("live");
      try { writeCachedCatalog(window.localStorage, rows); } catch { /* Storage unavailable. */ }
    } catch {
      if (request.current === controller) setStatus("fallback");
    } finally {
      clearTimeout(timer);
      if (request.current === controller) request.current = null;
    }
  }, []);

  useEffect(() => {
    try {
      const saved = readCachedCatalog(window.localStorage);
      if (saved !== null) setServices(saved);
    } catch { /* Fall back to the bundled catalog. */ }
    void refresh();
    const update = () => { void refresh(); };
    const timer = setInterval(update, 5 * 60 * 1000);
    window.addEventListener("focus", update);
    window.addEventListener("online", update);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", update);
      window.removeEventListener("online", update);
      request.current?.abort();
      request.current = null;
    };
  }, [refresh]);

  const value = useMemo(() => ({
    services,
    packages: services.filter((s) => s.type !== "single"),
    singles: services.filter((s) => s.type === "single"),
    status,
    isLoading: status === "loading",
    refresh,
  }), [services, status, refresh]);
  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  const context = useContext(CatalogContext);
  if (!context) throw new Error("CatalogProvider is missing");
  return context;
}
