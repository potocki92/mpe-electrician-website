"use client";
import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from "react";

import { useCatalog } from "./CatalogContext";
import { toggleCatalogService } from "@/lib/services/catalog";

interface ServiceContextType {
  selectedServices: string[];
  toggleService: (id: string) => void;
  setServices: (ids: string[]) => void;
}

const ServiceContext = createContext<ServiceContextType | undefined>(undefined);

export const ServiceProvider = ({ children }: { children: ReactNode }) => {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const { services, status } = useCatalog();
  useEffect(() => {
    if (status !== "live") return;
    setSelectedServices((current) => {
      const available = current.filter((id) => services.some((s) => s.id === id));
      return available.length === current.length ? current : available;
    });
  }, [services, status]);
  const toggleService = useCallback((id: string) => {
    setSelectedServices((prev) => toggleCatalogService(services, prev, id));
  }, [services]);

  const setServices = useCallback((ids: string[]) => setSelectedServices(ids), []);

  return (
    <ServiceContext.Provider
      value={{ selectedServices, toggleService, setServices }}
    >
      {children}
    </ServiceContext.Provider>
  );
};

export const useServiceContext = () => {
  const context = useContext(ServiceContext);
  if (!context)
    throw new Error("useServiceContext must be used within ServiceProvider");
  return context;
};
