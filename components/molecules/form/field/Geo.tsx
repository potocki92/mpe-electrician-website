"use client";
import { MapPin } from "lucide-react";
import { useFormContext } from "react-hook-form";

import { BaseInput, InputIcon } from "@/components/atoms/form/inputs";
import { CommonFieldProps } from "@/types/types";

import { FieldWrapper } from "./Wrapper";


export const GeoField = ({
  name,
  label,
  hint,
  placeholder,
}: CommonFieldProps) => {
  const { register } = useFormContext();

  return (
    <FieldWrapper name={name} label={label} hint={hint}>
      {/* Używamy zwykłego div relative jako kleju dla atomów */}
      <div className="relative w-full">
        <BaseInput {...register(name)} id={name} placeholder={placeholder} />
        <InputIcon icon={MapPin} />
      </div>
    </FieldWrapper>
  );
};
