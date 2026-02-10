"use client";

import { useFormContext } from "react-hook-form";

import { BaseCheckbox } from "@/components/atoms/form/inputs/BaseCheckbox";
import { CommonFieldProps } from "@/types/types";

import { FieldWrapper } from "./Wrapper";

export const CheckboxField = ({ name, label, hint }: CommonFieldProps) => {
  const { register } = useFormContext();
  return (
    <FieldWrapper name={name} label={label} hint={hint} isCheckbox={true}>
      <BaseCheckbox {...register(name)} id={name} />
    </FieldWrapper>
  );
};
