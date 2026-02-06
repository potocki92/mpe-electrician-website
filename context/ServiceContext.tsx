"use client";
import { createContext, useContext, useState, ReactNode } from "react";

interface ServiceContextType {
  selectedServices: string[];
  toggleService: (id: string) => void;
  setServices: (ids: string[]) => void;
}

const ServiceContext = createContext<ServiceContextType | undefined>(undefined);

export const ServiceProvider = ({ children }: { children: ReactNode }) => {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id],
    );
  };

  const setServices = (ids: string[]) => setSelectedServices(ids);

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
