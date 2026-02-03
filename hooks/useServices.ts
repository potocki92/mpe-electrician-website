"use client";
import { useState, useEffect } from "react";
import { getServices } from "@/lib/supabase/services-queries";
import { Service } from "@/types/types";

export function useServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadServices = async () => {
      try {
        const data = await getServices();
        if (data) setServices(data);
      } catch (error) {
        console.error("Błąd pobierania usług:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadServices();
  }, []);

  return {
    services,
    packages: services.filter(
      (s) => s.type === "package" || s.type === "complex",
    ),
    singles: services.filter((s) => s.type === "single" || !s.type),
  };
}
