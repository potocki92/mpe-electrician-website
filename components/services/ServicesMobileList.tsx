"use client";
import {
  ServicesSelectButton,
  ServicesPrice,
  ServiceTitle,
  ServicesMpeStandards,
} from "@/components/services";
import { Service } from "@/types/types";

import { GenericMobileList } from "../genericMobileList/GenericMobileList";

interface ServicesMobileListProps {
  services: Service[];
  selectedServices: string[];
  expandedId?: string | null;
  toggleService: (title: string) => void;
  setExpandedId?: (id: string | null) => void;
}
export const ServicesMobileList = ({
  services,
  selectedServices,
  toggleService,
}: ServicesMobileListProps) => {
  return (
    <GenericMobileList
      data={services}
      headerLabels={{ left: "Usługa", right: "Cena Netto"}}
      renderMain={(item, isExpanded) => (
        <ServiceTitle
          title={item.title}
          isExpanded={isExpanded}
          isSelected={selectedServices.includes(item.title)}
        />
      )}
      renderSecondary={(item) => (
        <ServicesPrice
          from={item.price_from}
          to={item.price_to}
          unit={item.unit}
        />
      )}
      renderActions={(item) => (
        <ServicesSelectButton
          isSelected={selectedServices.includes(item.title)}
          onClick={(e) => {
            e.stopPropagation();
            toggleService(item.title);
          }}
        />
      )}
      renderExpanded={(item) => (
        <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-sm text-white/70 space-y-3">
          <div>
            <p className="text-[10px] uppercase text-white/30 mb-1 font-bold">
              Opis:
            </p>
            <p className="leading-relaxed text-xs">{item.description}</p>
          </div>

          <div className="pt-2 border-t border-white/5">
            <ServicesMpeStandards />
          </div>
        </div>
      )}
    />
  );
};
