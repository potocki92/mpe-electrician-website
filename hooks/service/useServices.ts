"use client";

import { useState, useEffect, useMemo } from "react";

import { getServices } from "@/lib/supabase/services-queries";
import { Service, ServiceType } from "@/types/types";

/**
 * useServices
 * ---------------------------------------------------------------------------
 * React hook that fetches a list of services from Supabase and provides
 * convenient filtered arrays for packages and single services.
 *
 * Features:
 * - Fetches services asynchronously
 * - Tracks loading state
 * - Provides pre-filtered lists (`packages` and `singles`)
 * - Handles errors gracefully
 *
 * @example
 * ```tsx
 * const { services, packages, singles, isLoading } = useServices();
 *
 * if (isLoading) return <Spinner />;
 *
 * return (
 *   <div>
 *     <h2>Packages</h2>
 *     {packages.map(p => <ServiceCard key={p.id} service={p} />)}
 *   </div>
 * );
 * ```
 *
 * @returns {{
 *   services: Service[];
 *   packages: Service[];
 *   singles: Service[];
 *   isLoading: boolean;
 * }}
 * - `services`: all fetched services
 * - `packages`: services with type PACKAGE or COMPLEX
 * - `singles`: services with type SINGLE or no type
 * - `isLoading`: true while fetching data
 */
export const useServices = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true; // Safety for unmounted components

    const loadServices = async () => {
      try {
        const data = await getServices();
        if (isMounted && data) setServices(data);
      } catch (error) {
        console.error("Fetch error details:", {
          message: error instanceof Error ? error.message : "Unknown error",
          fullError: error,
        });
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    loadServices();

    return () => {
      isMounted = false;
    };
  }, []);

  // Memoized filtered arrays for performance
  const packages = useMemo(
    () =>
      services.filter(
        (s) => s.type === ServiceType.PACKAGE || s.type === ServiceType.COMPLEX,
      ),
    [services],
  );

  const singles = useMemo(
    () => services.filter((s) => s.type === ServiceType.SINGLE || !s.type),
    [services],
  );

  return { services, packages, singles, isLoading };
};
