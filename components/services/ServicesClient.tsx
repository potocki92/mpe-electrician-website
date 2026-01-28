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

type ServiceProps = {
  services: Service[];
};
export const ServicesClient = ({ services }: ServiceProps) => {
  const { selectedServices, toggleService } = useServiceContext();
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);

  useEffect(() => {
    // Funkcja sprawdzająca szerokość
    const checkIsDesktop = () => {
      setIsDesktop(window.innerWidth >= 768); // 768px to standardowy breakpoint 'md' w Tailwind
    };

    // Sprawdź przy montowaniu
    checkIsDesktop();

    // Dodaj listener na zmianę rozmiaru okna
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
          {isDesktop === true && (
            <ServicesDesktopTable
              services={services}
              selectedServices={selectedServices}
              toggleService={toggleService}
            />
          )}
          {isDesktop === false && (
            <ServicesMobileList
              services={services}
              selectedServices={selectedServices}
              toggleService={toggleService}
            />
          )}
          {isDesktop !== null && (
            <ServicesSummary selectedCount={selectedServices.length} />
          )}
        </Section.Body>
      </div>
    </Section>
  );
};
