"use client";
import { useServiceContext } from "@/context/ServiceContext";
import { Service } from "@/types/types";
import { ServicesDesktopTable } from "./ServicesDesktopTable";
import { ServicesMobileList } from "./ServicesMobileList";
import { Section } from "../section";
import { SERVICE_CONTENT } from "@/constants/service";
import { ServicesSummary } from "./ServicesSummary";
import { useEffect } from "react";
import { useState } from "react";
import { ServicesComplexPackages } from "./ServicesComplexPackages";
import { useServices } from "@/hooks/service/useServices";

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
        </Section.Body>
      </div>
    </Section>
  );
};
