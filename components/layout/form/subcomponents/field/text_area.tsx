/** subcomponents/field/text_area.tsx - module in form layout architecture. */
"use client";
import { useFormContext } from "react-hook-form";

import { BaseArea } from "@/components/layout/form/ui/inputs/base_area";
import { CommonFieldProps } from "@/types/types";

import { FieldWrapper } from "./wrapper";

export const AreaField = ({
  name,
  label,
  hint,
  ...props
}: CommonFieldProps) => {
  const { register } = useFormContext();
  return (
    <FieldWrapper name={name} label={label} hint={hint}>
      <BaseArea {...register(name)} {...props} id={name} />
    </FieldWrapper>
  );
};
