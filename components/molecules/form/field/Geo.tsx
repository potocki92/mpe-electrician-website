"use client";
import { MapPin } from "lucide-react";
import { FieldWrapper } from "./Wrapper";
import { InputIcon } from "@/components/atoms/form/InputIcon";
import { BaseInput } from "@/components/atoms/form/BaseInput";
import { CommonFieldProps } from "@/types/types";
import { useFormContext } from "react-hook-form";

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
        <BaseInput
          {...register(name)}
          id={name}
          placeholder={placeholder}
        />
        <InputIcon icon={MapPin} />
      </div>
    </FieldWrapper>
  );
};
