"use client";
import { Service, ServiceType } from "@/types/types";

export const useServiceRecommendations = (
  selectedServices: string[],
  services: Service[],
) => {
  const selectedSinglesCount = selectedServices.filter((id) => {
    const service = services.find((s) => s.id === id);
    return service?.type === ServiceType.SINGLE;
  }).length;

  const recommendedPackage = services.find((s) => s.type === ServiceType.COMPLEX);

  const hasAlreadySelectedPackage = selectedServices.some((id) => {
    const service = services.find((s) => s.id === id);
    return service?.type === ServiceType.COMPLEX;
  });

  const shouldRecommend =
    selectedSinglesCount >= 3 &&
    !hasAlreadySelectedPackage &&
    Boolean(recommendedPackage);

  return {
    shouldRecommend,
    recommendedPackage,
  };
};
