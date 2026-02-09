"use client";
import { useFormContext } from "react-hook-form";
import { Checkbox } from "@/components/atoms/form/Checkbox";
import { FieldWrapper } from "./Wrapper";
import { CommonFieldProps } from "@/types/types";

export const CheckboxField = ({ name, label, hint }: CommonFieldProps) => {
  const { register } = useFormContext();
  return (
    <FieldWrapper name={name} label={label} hint={hint} isCheckbox={true}>
      <Checkbox {...register(name)} id={name} />
    </FieldWrapper>
  );
};
