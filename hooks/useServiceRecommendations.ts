import { Service } from "@/types/types";

export const useServiceRecommendations = (
  selectedServices: string[],
  services: Service[],
) => {
  // 1. Liczymy tylko wybrane usługi, które NIE są pakietami
  const selectedSinglesCount = selectedServices.filter((title) => {
    const service = services.find((s) => s.title === title);
    return service?.type === "single";
  }).length;

  // 2. Szukamy dostępnego pakietu w danych
  const recommendedPackage = services.find((s) => s.type === "complex");

  // 3. Sprawdzamy, czy użytkownik już ma wybrany JAKIKOLWIEK pakiet
  const hasAlreadySelectedPackage = selectedServices.some((title) => {
    const service = services.find((s) => s.title === title);
    return service?.type === "complex";
  });

  // 4. Wyświetlamy, jeśli wybrano min. 3 pojedyncze i NIE wybrano jeszcze pakietu
  const shouldRecommend =
    selectedSinglesCount >= 3 &&
    !hasAlreadySelectedPackage &&
    Boolean(recommendedPackage);

  return {
    shouldRecommend,
    recommendedPackage,
  };
};
