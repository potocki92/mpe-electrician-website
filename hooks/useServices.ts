"use client";
import { useState, useEffect } from "react";
import { getServices } from "@/lib/supabase/services-queries"; // Twoja funkcja
import { UseFormSetValue } from "react-hook-form";
import { ContactFormData } from "@/components/contact/contactSchema";

export function useServices(setValue: UseFormSetValue<ContactFormData>) {
  const [dbServices, setDbServices] = useState<any[]>([]);

  useEffect(() => {
    const loadServices = async () => {
      try {
        const services = await getServices();
        if (services) setDbServices(services);
      } catch (error) {
        console.error("Błąd pobierania usług:", error);
      }
    };
    loadServices();
  }, []);

  useEffect(() => {
    const handleServiceSelect = (event: any) => {
      if (event.detail?.serviceValue) {
        setValue("serviceType", event.detail.serviceValue, {
          shouldValidate: true,
        });
      }
    };

    window.addEventListener("selectService", handleServiceSelect);
    return () => window.removeEventListener("selectService", handleServiceSelect);
  }, [setValue]);

  return { dbServices };
}
