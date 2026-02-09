"use client";
import { useFormContext } from "react-hook-form";
import { FormTextarea } from "@/components/atoms/form/Textarea";
import { FieldWrapper } from "./Wrapper";
import { CommonFieldProps } from "@/types/types";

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
