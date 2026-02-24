/** subcomponents/field/chips.tsx - module in form layout architecture. */
"use client";
import { useFormContext, Controller } from "react-hook-form";

import { CommonFieldProps } from "@/types/types";

import { SingleSelectChips } from "../chips/single_select_chips";

import { FieldWrapper } from "./wrapper";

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
          <SingleSelectChips
            options={options}
            value={value}
            onChange={onChange}
          />
        )}
      />
    </FieldWrapper>
  );
};
