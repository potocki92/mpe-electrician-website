"use client";

import { useEffect, useState } from "react";

import { SERVICE_CONTENT } from "@/constants/service";
import { useServiceContext } from "@/context/ServiceContext";
import { useServices } from "@/hooks/service/useServices";
import { Service } from "@/types/types";

import { DataColumn } from "../molecules/data-display/types";
import { ResponsiveDataGrid } from "../organisms/data-display";
import { Section } from "../section";

import { ServicesExpandedDetails } from "./_parts/ServicesExpandedDetails";
import { ServicesPrice } from "./_parts/ServicesPrice";
import { ServicesSelectButton } from "./_parts/ServicesSelectButton";
import { ServiceTitle } from "./_parts/ServicesTitle";
import { ServicesComplexPackages } from "./ServicesComplexPackages";
import { ServicesDesktopTable } from "./ServicesDesktopTable";
import { ServicesMobileList } from "./ServicesMobileList";
import { ServicesSummary } from "./ServicesSummary";

export const ServicesClient = () => {
  const { selectedServices, toggleService } = useServiceContext();
  const { singles } = useServices();
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);

  useEffect(() => {
    const checkIsDesktop = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    checkIsDesktop();
    window.addEventListener("resize", checkIsDesktop);
    return () => window.removeEventListener("resize", checkIsDesktop);
  }, []);

  const columns: DataColumn<Service>[] = [
    {
      key: "title",
      header: "Usługa",
      render: (item, isExpanded) => (
        <ServiceTitle
          title={item.title}
          isExpanded={isExpanded}
          isSelected={selectedServices.includes(item.id)}
        />
      ),
    },
    {
      key: "price_from",
      header: <span className="text-yellow-500">Cena Netto</span>,
      render: (item) => (
        <ServicesPrice
          from={item.price_from}
          to={item.price_to}
          unit={item.unit}
        />
      ),
    },
    {
      key: "id",
      header: "Wybór",
      className: "text-right",
      render: (item) => (
        <ServicesSelectButton
          isSelected={selectedServices.includes(item.id)}
          onClick={(e) => {
            e.stopPropagation();
            toggleService(item.id);
          }}
        />
      ),
    },
  ];

  return (
    <Section id="services">
      <div className="w-full max-w-6xl mx-auto relative z-10">
        <Section.Header>
          <Section.Badge>{SERVICE_CONTENT.badge}</Section.Badge>
          <Section.Title highlightedWord={SERVICE_CONTENT.highlightedWord}>
            {SERVICE_CONTENT.title}
          </Section.Title>
          <Section.Description>
            {SERVICE_CONTENT.description}
          </Section.Description>
        </Section.Header>
        <Section.Body>
          <ServicesComplexPackages />

          <div className="my-12">
            <div className="flex items-center gap-4 mb-12">
              <div className="h-px bg-white/10 grow" />
              <h3 className="text-white/50 uppercase tracking-widest text-[10px] font-black whitespace-nowrap">
                Szczegółowy cennik usług jednostkowych
              </h3>
              <div className="h-px bg-white/10 grow" />
            </div>
            {isDesktop ? (
              <ServicesDesktopTable
                services={singles}
                selectedServices={selectedServices}
                toggleService={toggleService}
              />
            ) : (
              <ServicesMobileList
                services={singles}
                selectedServices={selectedServices}
                toggleService={toggleService}
              />
            )}
          </div>
          {isDesktop !== null && (
            <ServicesSummary selectedCount={selectedServices.length} />
          )}

          <ResponsiveDataGrid
            data={singles}
            columns={columns}
            renderSubComponent={(item) => (
              <ServicesExpandedDetails description={item.description} />
            )}
          />
        </Section.Body>
      </div>
    </Section>
  );
};
