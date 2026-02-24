/** subcomponents/field/radio.tsx - module in form layout architecture. */
"use client";
import { useFormContext } from "react-hook-form";

import { BaseRadio } from "@/components/layout/form/ui/inputs";
import { FieldLabel } from "@/components/layout/form/ui/layout";
import { CommonFieldProps } from "@/types/types";

import { FieldWrapper } from "./wrapper";

export const RadioField = ({
  name,
  label,
  hint,
  options = [],
}: CommonFieldProps) => {
  const { register } = useFormContext();

  return (
    <FieldWrapper name={name} label={label} hint={hint}>
      <div className="flex flex-col gap-3 py-1">
        {options.map((option) => {
          const optionId = `${name}-${option.value}`;
          return (
            <FieldLabel
              key={option.value}
              htmlFor={optionId}
              className="group flex cursor-pointer items-center gap-3"
            >
              <BaseRadio
                {...register(name)}
                value={option.value}
                id={optionId}
              />
              <span className="text-sm text-zinc-400 transition-colors group-hover:text-white">
                {option.label}
              </span>
            </FieldLabel>
          );
        })}
      </div>
    </FieldWrapper>
  );
};
