import { useServiceContext } from "@/context/ServiceContext";
import { useServices } from "./useServices";
import { ServiceType } from "@/types/types";

export const useServiceSelection = () => {
  const { selectedServices, setServices } = useServiceContext();
  const { services } = useServices();

  const handleSelection = (id: string) => {
    const clickedService = services.find((s) => s.id === id);
    if (!clickedService) return;

    const isAlreadySelected = selectedServices.includes(id);

    // LOGIKA DLA PAKIETÓW (COMPLEX / PACKAGE)
    if (clickedService.type === ServiceType.COMPLEX || clickedService.type === ServiceType.PACKAGE) {
      if (isAlreadySelected) {
        setServices([]); // Odznaczamy pakiet -> czyścimy wszystko
      } else {
        setServices([id]); // Wybieramy nowy pakiet -> zastępuje wszystko inne
      }
      return;
    }

    // LOGIKA DLA USŁUG JEDNOSTKOWYCH (SINGLE)
    if (isAlreadySelected) {
      setServices(selectedServices.filter((sid) => sid !== id));
    } else {
      // Przy dodawaniu singla: usuwamy wszelkie pakiety z listy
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
    // Funkcja do usuwania konkretnych ID (np. kliknięcie w "X" na badge'u)
    removeServices: (ids: string[]) => {
      setServices(selectedServices.filter(sid => !ids.includes(sid)));
    }
  };
};