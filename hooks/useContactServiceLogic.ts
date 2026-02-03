import { COMPLEX } from "@/constants/contact";
import { useServiceSelection } from "@/hooks/useServiceSelection";
import { useServices } from "@/hooks/useServices";

export const useContactServiceLogic = () => {
  const { services, packages, singles } = useServices();
  const { isSelected, selectService, selectedServices, removeService } =
    useServiceSelection();

  const handleSelect = (id: string, isPackage: boolean) => {
    const service = services.find((s) => s.id === id);
    if (!service) return;

    const isAlreadySelected = isSelected(service.title);

    if (!isAlreadySelected) {
      if (isPackage) {
        selectedServices.forEach((selectedTitle) => {
          if (singles.some((s) => s.title === selectedTitle)) {
            removeService(selectedTitle);
          }
        });
      } else {
        selectedServices.forEach((selectedTitle) => {
          const isComplex = packages.some((p) => p.title === selectedTitle);
          const isFormattedComplex = selectedTitle.startsWith(`${COMPLEX}:`);
          if (isComplex || isFormattedComplex) {
            removeService(selectedTitle);
          }
        });
      }
    }

    selectService(service.title, isPackage);
  };

  const checkIsSelectedById = (id: string) => {
    const service = services.find((s) => s.id === id);
    return service ? isSelected(service.title) : false;
  };

  return {
    packages,
    singles,
    services,
    selectedServices,
    handleSelect,
    checkIsSelectedById,
  };
};
