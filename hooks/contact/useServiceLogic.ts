"use client";

import { useServices } from "@/hooks/service/useServices";
import { useServiceSelection } from "@/hooks/service/useServiceSelection";

/**
 * Komponuje dane usług i operacje zaznaczania na potrzeby formularza kontaktowego.
 */
export const useContactServiceLogic = () => {
  const { packages, singles, services } = useServices();
  const { selectedServices, handleSelection, isSelected } = useServiceSelection();

  return {
    packages,
    singles,
    allServices: services,
    selectedServices,
    handleSelect: handleSelection,
    checkIsSelectedById: isSelected,
  };
};
