"use client";
import { useFormContext } from "react-hook-form";

import { BaseInput } from "@/components/atoms/form/inputs/BaseInput";
import { CommonFieldProps } from "@/types/types";

import { FieldWrapper } from "./Wrapper";

export const InputField = ({
  name,
  label,
  hint,
  ...props
}: CommonFieldProps) => {
  const { register } = useFormContext();
  return (
    <FieldWrapper name={name} label={label} hint={hint}>
      <BaseInput {...register(name)} {...props} id={name} />
    </FieldWrapper>
  );
};
