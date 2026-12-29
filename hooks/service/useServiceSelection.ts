"use client";
import { useServiceContext } from "@/context/ServiceContext";

export const useServiceSelection = () => {
  const { selectedServices, toggleService, setServices } = useServiceContext();
  return {
    selectedServices,
    handleSelection: toggleService,
    isSelected: (id: string) => selectedServices.includes(id),
    removeServices: (ids: string[]) => setServices(selectedServices.filter((id) => !ids.includes(id))),
  };
};
