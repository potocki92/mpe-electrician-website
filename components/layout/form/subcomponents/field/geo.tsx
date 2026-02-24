/** subcomponents/field/geo.tsx - module in form layout architecture. */
"use client";
import { MapPin } from "lucide-react";
import { useFormContext } from "react-hook-form";

import { BaseInput, InputIcon } from "@/components/layout/form/ui/inputs";
import { CommonFieldProps } from "@/types/types";

import { FieldWrapper } from "./wrapper";


export const GeoField = ({
  name,
  label,
  hint,
  placeholder,
}: CommonFieldProps) => {
  const { register } = useFormContext();

  return (
    <FieldWrapper name={name} label={label} hint={hint}>
      <div className="relative w-full">
        <BaseInput {...register(name)} id={name} placeholder={placeholder} />
        <InputIcon icon={MapPin} />
      </div>
    </FieldWrapper>
  );
};
