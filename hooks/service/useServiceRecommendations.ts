"use client";
import { Service, ServiceType } from "@/types/types";

/**
 * useServiceRecommendations
 * ---------------------------------------------------------------------------
 * Custom hook that provides service package recommendations based on the user's
 * currently selected services.
 *
 * Logic:
 * - Recommends a PACKAGE/COMPLEX service if the user has selected multiple SINGLE services
 * - Does not recommend if a PACKAGE/COMPLEX is already selected
 *
 * @param {string[]} selectedServices - Array of currently selected service IDs
 * @param {Service[]} services - Array of all available services
 *
 * @returns {{
 *   shouldRecommend: boolean;
 *   recommendedPackage: Service | undefined;
 * }}
 * - `shouldRecommend`: true if a package recommendation should be shown
 * - `recommendedPackage`: the suggested PACKAGE/COMPLEX service
 *
 * @example
 * ```ts
 * const { shouldRecommend, recommendedPackage } = useServiceRecommendations(
 *   selectedServices,
 *   services
 * );
 * ```
 */
export const useServiceRecommendations = (
  selectedServices: string[],
  services: Service[]
): { shouldRecommend: boolean; recommendedPackage?: Service } => {
  // Create a map for O(1) lookups
  const serviceMap: Record<string, Service> = services.reduce((acc, s) => {
    acc[s.id] = s;
    return acc;
  }, {} as Record<string, Service>);

  // Count selected SINGLE services
  const selectedSinglesCount = selectedServices.reduce((count, id) => {
    const service = serviceMap[id];
    return count + (service?.type === ServiceType.SINGLE ? 1 : 0);
  }, 0);

  // Find a package/complex service for recommendation
  const recommendedPackage = services.find(
    (s) => s.type === ServiceType.COMPLEX || s.type === ServiceType.PACKAGE
  );

  // Check if user already selected a package/complex
  const hasAlreadySelectedPackage = selectedServices.some((id) => {
    const service = serviceMap[id];
    return service?.type === ServiceType.COMPLEX || service?.type === ServiceType.PACKAGE;
  });

  const shouldRecommend =
    selectedSinglesCount >= 3 && !hasAlreadySelectedPackage && Boolean(recommendedPackage);

  return { shouldRecommend, recommendedPackage };
};
