"use client";
import { useState, useEffect } from "react";
import { useServiceContext } from "@/context/ServiceContext";
import { getServices } from "@/lib/supabase/services-queries";
import { Service } from "@/types/types";
import { ServicesDesktopTable } from "./ServicesDesktopTable";
import { ServicesMobileList } from "./ServicesMobileList";
import { ServicesSummary } from "./ServicesSummary";
import { Section } from "../section";
import { SERVICE_CONTENT } from "../../constants/service";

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
    <Section
      id="pricing"
      className="block relative py-24 bg-[#0a0a0a] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 relative z-10">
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
          <ServicesDesktopTable {...listProps} />
          <ServicesMobileList {...listProps} />
          <ServicesSummary
            selectedCount={selectedServices.length}
            onScrollToContact={scrollToContact}
          />
        </Section.Body>
      </div>
    </Section>
  );
}
