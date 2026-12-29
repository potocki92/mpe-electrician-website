/** subcomponents/field/select.tsx - module in form layout architecture. */
"use client";

import { Controller, useFormContext } from "react-hook-form";

import { Select } from "@/components/layout/select";
import { type CommonFieldProps } from "@/types/types";

import { FieldWrapper } from "./wrapper";

export const SelectField = ({
  name,
  label,
  hint,
  options = [],
  placeholder
}: CommonFieldProps) => {
  const { control } = useFormContext();

  return (
    <FieldWrapper name={name} label={label} hint={hint}>
      <Controller
        name={name}
        control={control}
        render={({ field: { value, onChange } }) => (
          <Select 
            value={Array.isArray(value) ? value : value ? [value] : []} 
            onChange={onChange}
          >
            <Select.Root>
              <Select.Anchor asChild>
                <Select.Trigger 
                  placeholder={placeholder}
                  renderBadge={(id) => {
                    const option = options.find(opt => opt.value === id);
                    return option ? (
                      <Select.Badge key={id} label={option.label} />
                    ) : null;
                  }}
                />
              </Select.Anchor>
              
              <Select.Content>
                {label && <Select.Label>{label}</Select.Label>}
                <Select.List>
                  {options.map((opt) => (
                    <Select.Item
                      key={opt.value}
                      id={opt.value}
                      title={opt.label}
                      description={opt.description}
                      variant="yellow"
                    />
                  ))}
                </Select.List>
              </Select.Content>
            </Select.Root>
          </Select>
        )}
      />
    </FieldWrapper>
  );
};