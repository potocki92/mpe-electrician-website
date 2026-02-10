"use client";
import { useFormContext } from "react-hook-form";

import { BaseArea } from "@/components/atoms/form/inputs/BaseArea";
import { CommonFieldProps } from "@/types/types";

import { FieldWrapper } from "./Wrapper";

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
