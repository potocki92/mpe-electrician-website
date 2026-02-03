import { COMPLEX } from "@/constants/contact";
import { useServiceContext } from "@/context/ServiceContext";

export const useServiceSelection = () => {
  const { selectedServices, toggleService } = useServiceContext();

  const isSelected = (title: string) =>
    selectedServices.includes(title) ||
    selectedServices.includes(`${COMPLEX}: ${title}`);

  const selectService = (title: string, isPackage: boolean) => {
    const formatted = isPackage ? `${COMPLEX}: ${title}` : title;

    const alreadySelected = selectedServices.includes(formatted);

    if (isPackage && !alreadySelected) {
      selectedServices
        .filter((s) => s.startsWith(`${COMPLEX}:`))
        .forEach(toggleService);
    }

    toggleService(formatted);
  };

  return {
    selectedServices,
    isSelected,
    selectService,
    removeService: toggleService,
  };
};
