"use client";

import { SERVICE_CONTENT } from "@/constants/service";
import { useServiceContext } from "@/context/ServiceContext";
import { useServices } from "@/hooks/service/useServices";
import { Service } from "@/types/types";

import { ResponsiveDataGrid } from "../layout/data-tables";
import { DataColumn } from "../layout/data-tables/types/columns-types";
import { Section } from "../layout/section";

import { ServicesExpandedDetails } from "./_parts/ServicesExpandedDetails";
import { ServicesPrice } from "./_parts/ServicesPrice";
import { ServicesSelectButton } from "./_parts/ServicesSelectButton";
import { ServiceTitle } from "./_parts/ServicesTitle";
import { ServicesComplexPackages } from "./ServicesComplexPackages";

export const ServicesClient = () => {
  const { selectedServices, toggleService } = useServiceContext();
  const { singles, packages, status, refresh } = useServices();

  const columns: DataColumn<Service>[] = [
    {
      key: "title",
      header: "Usługa",
      meta: { mobile: { variant: "main" } },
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
      meta: { mobile: { variant: "secondary" } },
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
      meta: { mobile: { variant: "action" } },
      headerClassName: "text-right w-[180px]",
      bodyCellClassName: "text-right",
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
          {status !== "live" && (
            <div data-light="card" role="status" className="rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-4 text-sm text-yellow-100 flex flex-wrap items-center justify-between gap-2">
              <span>{status === "loading" ? "Sprawdzam aktualność cennika." : "Wyświetlamy ostatnio dostępny cennik. Cenę i dostępność potwierdzę przy wycenie."}</span>
              {status === "fallback" && <button type="button" className="underline" onClick={refresh}>Odśwież</button>}
            </div>
          )}
          {packages.length > 0 && <ServicesComplexPackages />}

          <div className="my-12">
            <div className="flex items-center gap-4 mb-12">
              <div className="h-px bg-white/10 grow" />
              <h3 data-light="label" className="text-white/50 uppercase tracking-widest text-[10px] font-black whitespace-nowrap">
                Drobne prace i montaż
              </h3>
              <div className="h-px bg-white/10 grow" />
            </div>
            
          </div>
          <div data-light="pricing">
          {singles.length ? <ResponsiveDataGrid
            data={singles}
            columns={columns}
            renderSubComponent={(item: Service) => (
              <ServicesExpandedDetails description={item.description} />
            )}
          /> : <p className="text-center text-white/60 py-6">Zapytaj o indywidualną wycenę usług.</p>}
          <p className="mt-8 text-sm leading-relaxed text-white/60 max-w-3xl mx-auto">
            Oferta dotyczy prac montażowych. Jeśli zakres wymaga pomiarów ochronnych,
            protokołu lub odbioru instalacji, wykonuje je odrębnie osoba z odpowiednimi
            kwalifikacjami. Nie oferuję samodzielnych pomiarów odbiorczych.
          </p>
          </div>
        </Section.Body>
      </div>
    </Section>
  );
};
