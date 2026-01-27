"use client";
import React, { useState, useEffect } from "react";
import { useServiceContext } from "@/context/ServiceContext";
import { getServices } from "@/lib/supabase/services-queries";
import { Service } from "@/types/types";
import { ServicesHeader } from "./ServicesHeader";
import { ServicesDesktopTable } from "./ServicesDesktopTable";
import { ServicesMobileList } from "./ServicesMobileList";
import { ServicesSummary } from "./ServicesSummary";
import { DataTable } from "../dataTables/DataTables";
import { ColumnDef } from "../dataTables/types";

const serviceColumns: ColumnDef<Service>[] = [
  { header: "Usługa", accessorKey: "title", className: "w-2/3" },
  { header: "Cena Netto", accessorKey: "price_from", className: "w-1/6" },
  { header: "Wybór", accessorKey: "unit", className: "w-1/6" },
];
export function Services() {
  const { selectedServices, toggleService } = useServiceContext();
  const [services, setServices] = useState<Service[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await getServices();
      setServices(data);
      setIsLoading(false);
    }
    load();
  }, []);

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const listProps = {
    services,
    selectedServices,
    expandedId,
    toggleService,
    setExpandedId,
  };

  return (
    <section
      id="pricing"
      className="relative py-24 bg-[#0a0a0a] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <ServicesHeader />
        <ServicesDesktopTable {...listProps} />

        <ServicesMobileList {...listProps} />

        <ServicesSummary
          selectedCount={selectedServices.length}
          onScrollToContact={scrollToContact}
        />
      </div>
    </section>
  );
}
