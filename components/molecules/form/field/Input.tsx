"use client";
import { useFormContext } from "react-hook-form";
import { FieldWrapper } from "./Wrapper";
import { CommonFieldProps } from "@/types/types";
import { BaseInput } from "@/components/atoms/form/BaseInput";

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
