import { useServiceContext } from "@/context/ServiceContext";

export const useServiceSelection = () => {
  const { selectedServices, toggleService } = useServiceContext();

  const isSelected = (title: string) =>
    selectedServices.includes(title) ||
    selectedServices.includes(`KOMPLEKSOWO: ${title}`);

  const selectService = (title: string, isPackage: boolean) => {
    const formatted = isPackage ? `KOMPLEKSOWO: ${title}` : title;

    if (isPackage) {
      selectedServices
        .filter((s) => s.startsWith("KOMPLEKSOWO:"))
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
