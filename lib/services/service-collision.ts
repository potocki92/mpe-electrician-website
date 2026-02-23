import { Service, ServiceType } from "@/types/types";

import { CollisionResult } from "./types";

/**
 * Wykrywa kolizję pomiędzy nowo wybieraną usługą a aktualnie zaznaczonymi usługami.
 *
 * Reguły:
 * - jeśli nie ma wcześniej wybranych usług, kolizja nie występuje,
 * - wybór usługi pakietowej (`ServiceType.COMPLEX`) koliduje ze wszystkimi
 *   wcześniej zaznaczonymi usługami,
 * - wybór usługi niepakietowej koliduje, gdy w zaznaczonych usługach istnieje
 *   przynajmniej jeden pakiet.
 *
 * @param service - Usługa, którą użytkownik próbuje aktualnie wybrać.
 * @param selectedServices - Identyfikatory usług wybranych przed bieżącą akcją.
 * @param services - Pełna lista usług referencyjnych używana do odczytu typu usługi.
 * @returns Obiekt z informacją o kolizji i listą konfliktujących identyfikatorów.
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
