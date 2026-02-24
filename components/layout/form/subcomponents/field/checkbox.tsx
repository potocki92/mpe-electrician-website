/** subcomponents/field/checkbox.tsx - module in form layout architecture. */
"use client";

import { useFormContext } from "react-hook-form";

import { BaseCheckbox } from "@/components/layout/form/ui/inputs/base_checkbox";
import { CommonFieldProps } from "@/types/types";

import { FieldWrapper } from "./wrapper";

export const CheckboxField = ({ name, label, hint }: CommonFieldProps) => {
  const { register } = useFormContext();
  return (
    <FieldWrapper name={name} label={label} hint={hint} isCheckbox={true}>
      <BaseCheckbox {...register(name)} id={name} />
    </FieldWrapper>
  );
};
