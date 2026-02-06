"use client";

import { Sparkles, Layers } from "lucide-react";
import { ServiceType } from "@/types/types";
import { useServiceRecommendations } from "@/hooks/service/useServiceRecommendations";
import { useContactServiceLogic } from "@/hooks/contact/useServiceLogic";
import { Select } from "@/components/molecules/select";
import { Label } from "../atoms/form/Label";
import { ReactNode } from "react";
export const ServiceSelect = ({
  value,
  onChange,
  label,
  placeholder,
}: {
  value: string[];
  onChange: (val: string[]) => void;
  label?: string | ReactNode;
  placeholder?: string;
}) => {
  const { packages, singles, allServices, selectedServices, handleSelect } =
    useContactServiceLogic();

  const { shouldRecommend, recommendedPackage } = useServiceRecommendations(
    selectedServices,
    allServices,
  );

  const onServiceClick = (id: string) => {
    handleSelect(id);

    const isSelected = selectedServices.includes(id);
    const updatedServices = isSelected
      ? selectedServices.filter((s) => s !== id)
      : [...selectedServices, id];

    onChange(updatedServices);
  };

  return (
    <Select value={selectedServices} onChange={onServiceClick}>
      <Label>{label || "Wybierz zakres prac:"}</Label>

      {shouldRecommend && recommendedPackage && (
        <Select.Banner service={recommendedPackage} onSelect={onServiceClick} />
      )}

      <Select.Root>
        <Select.Anchor asChild>
          <Select.Trigger
            placeholder={placeholder || "Kliknij, aby wybrać..."}
            renderBadge={(id: string) => {
              const s = allServices.find((item) => item.id === id);
              if (!s) return null;
              return (
                <Select.Badge
                  key={id}
                  label={s.title}
                  variant={
                    s.type === ServiceType.COMPLEX ? "primary" : "secondary"
                  }
                  onRemove={() => onServiceClick(id)}
                />
              );
            }}
          />
        </Select.Anchor>

        <Select.Content>
          <Select.Label icon={<Sparkles className="w-3 h-3" />}>
            Rekomendowane pakiety
          </Select.Label>
          <Select.List>
            {packages.map((p) => (
              <Select.Item
                key={p.id}
                id={p.id}
                title={p.title}
                description={p.description}
                variant="blue"
              />
            ))}
          </Select.List>

          <Select.Label
            icon={<Layers className="w-3 h-3" />}
            className="text-white/30 border-t border-white/5 mt-4"
          >
            Usługi jednostkowe
          </Select.Label>
          <Select.List>
            {singles.map((s) => (
              <Select.Item
                key={s.id}
                id={s.id}
                title={s.title}
                variant="yellow"
              />
            ))}
          </Select.List>
        </Select.Content>
      </Select.Root>
    </Select>
  );
};
