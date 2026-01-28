"use client";
import { useServiceContext } from "@/context/ServiceContext";
import { Service } from "@/types/types";
import { ServicesDesktopTable } from "./ServicesDesktopTable";
import { ServicesMobileList } from "./ServicesMobileList";
import { Section } from "../section";
import { SERVICE_CONTENT } from "@/constants/service";
import { ServicesSummary } from "./ServicesSummary";

type ServiceProps = {
  services: Service[];
};
export const ServicesClient = ({ services }: ServiceProps) => {
  const { selectedServices, toggleService } = useServiceContext();

  return (
    <Section id="pricing">
      <div className="max-w-6xl mx-auto relative z-10">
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
          <ServicesDesktopTable
            services={services}
            selectedServices={selectedServices}
            toggleService={toggleService}
          />
          <ServicesMobileList
            services={services}
            selectedServices={selectedServices}
            toggleService={toggleService}
          />
          <ServicesSummary selectedCount={selectedServices.length} />
        </Section.Body>
      </div>
    </Section>
  );
}
