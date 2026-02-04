"use client";

import { Sparkles, Layers } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ServiceType } from "@/types/types";
import { useServiceRecommendations } from "@/hooks/service/useServiceRecommendations";
import { useContactServiceLogic } from "@/hooks/contact/useContactServiceLogic";
import { ServiceSelect } from "../service-select"

export const ServiceSelectRoot = ({
  value,
  onChange,
}: {
  value: number[];
  onChange: (val: string[]) => void;
}) => {
  const {
    packages,
    singles,
    allServices,
    selectedServices,
    handleSelect,
    checkIsSelectedById,
  } = useContactServiceLogic();

  const onServiceClick = (id: string) => {
    const isSelected = selectedServices.includes(id);
    const updatedServices = isSelected
      ? selectedServices.filter((s) => s !== id)
      : [...selectedServices, id];

    onChange(updatedServices);
    handleSelect(id);
  };
  const { shouldRecommend, recommendedPackage } = useServiceRecommendations(
    selectedServices,
    allServices,
  );

  return (
    <div className="space-y-2 w-full">
      <label className="text-sm font-semibold text-white/70 block px-1">
        Wybierz zakres prac:
      </label>

      {shouldRecommend && recommendedPackage && (
        <ServiceSelect.Banner
          service={recommendedPackage}
          onSelect={(id) => onServiceClick(id)}
        />
      )}

      <Popover>
        <PopoverTrigger asChild>
          <ServiceSelect.Trigger />
        </PopoverTrigger>

        <PopoverContent
          className="w-[calc(100vw-2rem)] sm:w-[--radix-popover-trigger-width] max-w-2xl bg-[#0F0F0F] border-white/10 p-1 shadow-2xl backdrop-blur-2xl rounded-xl z-9999"
          align="center"
          sideOffset={8}
        >
          <ServiceSelect.Label icon={<Sparkles className="w-3 h-3" />}>
            Rekomendowane pakiety
          </ServiceSelect.Label>
          <ServiceSelect.List
            services={packages}
            variant={ServiceType.PACKAGE}
            isSelected={checkIsSelectedById}
            onSelect={onServiceClick}
          />

          <ServiceSelect.Label
            icon={<Layers className="w-3 h-3" />}
            className="text-white/30 border-t border-white/5 mt-4"
          >
            Usługi jednostkowe
          </ServiceSelect.Label>
          <ServiceSelect.List
            services={singles}
            variant={ServiceType.SINGLE}
            isSelected={checkIsSelectedById}
            onSelect={onServiceClick}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
};
