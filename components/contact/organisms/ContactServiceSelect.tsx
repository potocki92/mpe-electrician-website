"use client";

import { ChevronDown, X, Sparkles, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useServices } from "@/hooks/useServices";
import { useServiceSelection } from "@/hooks/useServiceSelection";
import { ContactServiceSectionLabel } from "../atoms/ContactServiceSectionLabel";
import { ContactServiceList } from "../molecules/ContactServiceList";
import { SERVICE_TYPE } from "@/types/types";
import { ContactServiceSelectTrigger } from "../molecules/ContactServiceSelectTrigger";

export const ContactServiceSelect = () => {
  const { services, packages, singles } = useServices();
  const { isSelected, selectService, selectedServices, removeService } =
    useServiceSelection();

  const handleSelect = (id: string, isPackage: boolean) => {
    const service = services.find((s) => s.id === id);
    if (service) {
      selectService(service.title, isPackage);
    }
  };
  const checkIsSelectedById = (id: string) => {
    const service = services.find((s) => s.id === id);
    return service ? isSelected(service.title) : false;
  };
  return (
    <div className="space-y-2 w-full">
      <label className="text-sm font-semibold text-white/70 block px-1">
        Wybierz zakres prac:
      </label>

      <Popover>
        <PopoverTrigger asChild>
            <ContactServiceSelectTrigger/>
        </PopoverTrigger>

        <PopoverContent
          className="w-[calc(100vw-2rem)] sm:w-[--radix-popover-trigger-width] max-w-2xl bg-[#0F0F0F] border-white/10 p-1 shadow-2xl backdrop-blur-2xl rounded-xl z-9999"
          align="center"
          sideOffset={8}
        >
          <ContactServiceSectionLabel icon={<Sparkles className="w-3 h-3" />}>
            Rekomendowane pakiety
          </ContactServiceSectionLabel>
          <ContactServiceList
            services={packages}
            variant={SERVICE_TYPE.PACKAGE}
            isSelected={checkIsSelectedById}
            onSelect={handleSelect}
          />{" "}
          <ContactServiceSectionLabel
            icon={<Layers className="w-3 h-3" />}
            className="text-white/30 border-t border-white/5 mt-4"
          >
            Usługi jednostkowe
          </ContactServiceSectionLabel>
          <ContactServiceList
            services={singles}
            variant={SERVICE_TYPE.SINGLE}
            isSelected={checkIsSelectedById}
            onSelect={handleSelect}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
};
