"use client";
import { useFormContext } from "react-hook-form";
import { FieldWrapper } from "./Wrapper";
import { CommonFieldProps } from "@/types/types";
import { FormTextarea } from "@/components/atoms/form/BaseArea";

export const AreaField = ({
  name,
  label,
  hint,
  ...props
}: CommonFieldProps) => {
  const { register } = useFormContext();
  return (
    <FieldWrapper name={name} label={label} hint={hint}>
      <FormTextarea {...register(name)} {...props} id={name} />
    </FieldWrapper>
  );
};
