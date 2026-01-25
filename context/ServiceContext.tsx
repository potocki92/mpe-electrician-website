"use client";
import React, { createContext, useContext, useState, ReactNode } from "react";

interface ServiceContextType {
  selectedServices: string[]; // przechowujemy tytuły usług
  toggleService: (title: string) => void;
  setServices: (titles: string[]) => void;
}

const ServiceContext = createContext<ServiceContextType | undefined>(undefined);

export function ServiceProvider({ children }: { children: ReactNode }) {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    );
  };

  const setServices = (titles: string[]) => setSelectedServices(titles);

  return (
    <ServiceContext.Provider value={{ selectedServices, toggleService, setServices }}>
      {children}
    </ServiceContext.Provider>
  );
}

export const useServiceContext = () => {
  const context = useContext(ServiceContext);
  if (!context) throw new Error("useServiceContext must be used within ServiceProvider");
  return context;
};
