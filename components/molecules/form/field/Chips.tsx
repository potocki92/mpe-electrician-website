"use client";
import { useFormContext, Controller } from "react-hook-form";
import { BaseChips } from "@/components/atoms/form/BaseChips";
import { FieldWrapper } from "./Wrapper";
import { CommonFieldProps } from "@/types/types";

export const ChipsField = ({
  name,
  label,
  hint,
  options = [],
}: CommonFieldProps) => {
  const { control } = useFormContext();

  return (
    <FieldWrapper name={name} label={label} hint={hint}>
      <Controller
        name={name}
        control={control}
        render={({ field: { onChange, value } }) => (
          <BaseChips options={options} value={value} onChange={onChange} />
        )}
      />
    </FieldWrapper>
  );
};
