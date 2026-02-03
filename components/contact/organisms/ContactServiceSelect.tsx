"use client";

import { ChevronDown, X, Sparkles, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { useServices } from "@/hooks/useServices";
import { useServiceSelection } from "@/hooks/useServiceSelection";
import { ContactServiceSectionLabel } from "../atoms/ContactServiceSectionLabel";
import { ContactServiceList } from "../molecules/ContactServiceList";
import { SERVICE_TYPE } from "@/types/types";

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
          <div
            className={cn(
              "relative flex min-h-12.5 w-full items-center justify-between rounded-xl border bg-white/5 px-3 py-2 text-sm shadow-sm transition-colors hover:bg-white/10 cursor-pointer",
              selectedServices.length > 0
                ? "border-blue-500/50"
                : "border-white/10",
            )}
          >
            <div className="flex flex-wrap gap-1.5 mr-6">
              {selectedServices.length === 0 && (
                <span className="text-white/40 italic">
                  Kliknij, aby wybrać usługi...
                </span>
              )}

              {selectedServices.map((serviceTitle) => {
                const isComplex = serviceTitle.startsWith("KOMPLEKSOWO:");
                const displayTitle = serviceTitle.replace("KOMPLEKSOWO: ", "");

                return (
                  <Badge
                    key={serviceTitle}
                    variant="secondary"
                    className={cn(
                      "flex items-center gap-1 pr-1 pl-2 py-0.5 text-[11px] font-normal border",
                      isComplex
                        ? "bg-blue-500/20 text-blue-200 border-blue-500/30 hover:bg-blue-500/30"
                        : "bg-yellow-500/10 text-yellow-200 border-yellow-500/20 hover:bg-yellow-500/20",
                    )}
                    onClick={(e) => {
                      e.stopPropagation();
                      removeService(serviceTitle);
                    }}
                  >
                    {isComplex && <Layers className="w-3 h-3 mr-0.5" />}
                    {!isComplex && <Sparkles className="w-3 h-3 mr-0.5" />}
                    {displayTitle}
                    <div className="ml-1 rounded-full p-0.5 hover:bg-white/20 cursor-pointer">
                      <X className="w-3 h-3" />
                    </div>
                  </Badge>
                );
              })}
            </div>

            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 opacity-50" />
          </div>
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
