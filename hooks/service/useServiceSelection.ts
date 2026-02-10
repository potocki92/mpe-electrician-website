"use client";
import { useServiceContext } from "@/context/ServiceContext";
import { ServiceType } from "@/types/types";

import { useServices } from "./useServices";

export const useServiceSelection = () => {
  const { selectedServices, setServices } = useServiceContext();
  const { services } = useServices();

  const handleSelection = (id: string) => {
    const clickedService = services.find((s) => s.id === id);
    if (!clickedService) return;

    const isAlreadySelected = selectedServices.includes(id);
    
    if (clickedService.type === ServiceType.COMPLEX || clickedService.type === ServiceType.PACKAGE) {
      if (isAlreadySelected) {
        setServices([]);
      } else {
        setServices([id]);
      }
      return;
    }

    if (isAlreadySelected) {
      setServices(selectedServices.filter((sid) => sid !== id));
    } else {
      const onlyOtherSingles = selectedServices.filter((sid) => {
        const s = services.find((srv) => srv.id === sid);
        return s?.type === ServiceType.SINGLE;
      });
      setServices([...onlyOtherSingles, id]);
    }
  };

  return {
    selectedServices,
    handleSelection,
    isSelected: (id: string) => selectedServices.includes(id),
    removeServices: (ids: string[]) => {
      setServices(selectedServices.filter(sid => !ids.includes(sid)));
    }
  };
};