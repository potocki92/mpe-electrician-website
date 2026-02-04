// hooks/useContactServiceLogic.ts
import { useServices } from "@/hooks/useServices";
import { useServiceSelection } from "@/hooks/useServiceSelection";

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