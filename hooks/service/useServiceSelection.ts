"use client";

import { useServiceContext } from "@/context/ServiceContext";
import { Service, ServiceType } from "@/types/types";

import { useServices } from "./useServices";

/**
 * useServiceSelection
 * ---------------------------------------------------------------------------
 * Custom React hook to manage service selection logic in a service booking context.
 *
 * Features:
 * - Handles selection/deselection of SINGLE, PACKAGE, and COMPLEX services
 * - Ensures PACKAGE/COMPLEX are mutually exclusive with other services
 * - Provides helper functions to check selection and remove multiple services
 *
 * @returns {{
 *   selectedServices: string[];
 *   handleSelection: (id: string) => void;
 *   isSelected: (id: string) => boolean;
 *   removeServices: (ids: string[]) => void;
 * }}
 */
export const useServiceSelection = () => {
  const { selectedServices, setServices } = useServiceContext();
  const { services } = useServices();

  // Map of services for faster lookup
  const serviceMap: Record<string, Service> = services.reduce((acc, s) => {
    acc[s.id] = s;
    return acc;
  }, {} as Record<string, Service>);

  /**
   * handleSelection
   * -------------------------------------------------------------------------
   * Selects or deselects a service based on its type and current selection.
   *
   * - SINGLE services can be combined with other SINGLE services
   * - PACKAGE or COMPLEX services are exclusive (only one can be selected)
   *
   * @param {string} id - The ID of the service to select/deselect
   */
  const handleSelection = (id: string) => {
    const clickedService = serviceMap[id];
    if (!clickedService) return;

    const isAlreadySelected = selectedServices.includes(id);

    switch (clickedService.type) {
      case ServiceType.COMPLEX:
      case ServiceType.PACKAGE:
        setServices(isAlreadySelected ? [] : [id]);
        break;

      case ServiceType.SINGLE:
      default:
        if (isAlreadySelected) {
          setServices(selectedServices.filter((sid) => sid !== id));
        } else {
          // Keep only other SINGLE services
          const onlyOtherSingles = selectedServices.filter((sid) => {
            const s = serviceMap[sid];
            return s?.type === ServiceType.SINGLE;
          });
          setServices([...onlyOtherSingles, id]);
        }
        break;
    }
  };

  /**
   * isSelected
   * -------------------------------------------------------------------------
   * Checks if a service is currently selected
   *
   * @param {string} id
   * @returns {boolean}
   */
  const isSelected = (id: string) => selectedServices.includes(id);

  /**
   * removeServices
   * -------------------------------------------------------------------------
   * Removes multiple services from the current selection
   *
   * @param {string[]} ids - Array of service IDs to remove
   */
  const removeServices = (ids: string[]) => {
    setServices(selectedServices.filter((sid) => !ids.includes(sid)));
  };

  return { selectedServices, handleSelection, isSelected, removeServices };
};
