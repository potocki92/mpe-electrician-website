import { Service, ServiceType } from "@/types/types";

import { CollisionResult } from "./types";

/**
 * Detects collisions between a selected service and already selected services.
 */
export const detectServiceCollision = (
  service: Service,
  selectedServices: readonly string[],
  services: readonly Service[]
): CollisionResult => {
  const isPackage = service.type === ServiceType.COMPLEX;

  if (!selectedServices.length) return { hasCollision: false, conflictingIds: [] };

  if (isPackage) return { hasCollision: true, conflictingIds: [...selectedServices] };

  const conflictingPackages = selectedServices.filter((id) => {
    const selectedService = services.find((s) => s.id === id);
    return selectedService?.type === ServiceType.COMPLEX;
  });

  return { hasCollision: conflictingPackages.length > 0, conflictingIds: conflictingPackages };
};
