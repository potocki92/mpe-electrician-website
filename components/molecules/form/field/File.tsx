"use client";
import { useFormContext, Controller } from "react-hook-form";
import { FieldWrapper } from "./Wrapper";
import { CommonFieldProps } from "@/types/types";
import { BaseFile } from "@/components/atoms/form/BaseFile";

export const FileField = ({ name, label, hint }: CommonFieldProps) => {
  const { control } = useFormContext();

  return (
    <FieldWrapper name={name} label={label} hint={hint}>
      <Controller
        name={name}
        control={control}
        render={({ field: { value, onChange } }) => (
          <BaseFile value={value} onChange={onChange} />
        )}
      />
    </FieldWrapper>
  );
};
