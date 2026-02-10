"use client";

import { Layers, Sparkles } from "lucide-react";
import { Controller, useFormContext } from "react-hook-form";

import { Select } from "@/components/molecules/select";
import { useContactServiceLogic } from "@/hooks/contact";
import { CommonFieldProps } from "@/types/types";
import { ServiceType } from "@/types/types";

import { FieldWrapper } from "../molecules/form/field/Wrapper";

export const ServiceSelect = ({
  name,
  label,
  hint,
  placeholder,
}: CommonFieldProps) => {
  const { control } = useFormContext();
  const { packages, singles, allServices, handleSelect } = useContactServiceLogic();

  return (
    <FieldWrapper name={name} label={label} hint={hint}>
      <Controller
        name={name}
        control={control}
        render={({ field: { value, onChange } }) => {
          // value to tablica wybranych ID
          const selectedServices = Array.isArray(value) ? value : [];

          const onServiceClick = (id: string) => {
            handleSelect(id); // logika wewnętrzna (np. wykluczenia)
            
            const isSelected = selectedServices.includes(id);
            const updated = isSelected
              ? selectedServices.filter((s: string) => s !== id)
              : [...selectedServices, id];
            
            onChange(updated); // informujemy react-hook-form o zmianie
          };

          return (
            <Select value={selectedServices} onChange={onServiceClick}>
              {/* Usunęliśmy stąd Label, bo zajmuje się nim FieldWrapper */}
              
              <Select.Root>
                <Select.Anchor asChild>
                  <Select.Trigger
                    placeholder={placeholder || "Kliknij, aby wybrać..." }
                    renderBadge={(id) => {
                      const s = allServices.find((item) => item.id === id);
                      if (!s) return null;
                      return (
                        <Select.Badge
                          key={id}
                          label={s.title}
                          variant={s.type === ServiceType.COMPLEX ? "primary" : "secondary"}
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
                      <Select.Item key={p.id} id={p.id} title={p.title} description={p.description} variant="blue" />
                    ))}
                  </Select.List>

                  <Select.Label icon={<Layers className="w-3 h-3" />} className="border-t border-white/5 mt-4">
                    Usługi jednostkowe
                  </Select.Label>
                  <Select.List>
                    {singles.map((s) => (
                      <Select.Item key={s.id} id={s.id} title={s.title} variant="yellow" />
                    ))}
                  </Select.List>
                </Select.Content>
              </Select.Root>
            </Select>
          );
        }}
      />
    </FieldWrapper>
  );
};