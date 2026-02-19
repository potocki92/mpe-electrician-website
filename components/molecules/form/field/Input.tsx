"use client";
import { useFormContext } from "react-hook-form";

import { InputIcon } from "@/components/atoms/form/inputs";
import { BaseInput } from "@/components/atoms/form/inputs/BaseInput";
import { CommonFieldProps } from "@/types/types";

import { FieldWrapper } from "./Wrapper";


export const InputField = ({
  name,
  label,
  hint,
  icon,
  ...props
}: CommonFieldProps) => {
  const { register } = useFormContext();
  return (
    <FieldWrapper name={name} label={label} hint={hint}>
      <div className="relative w-full">
        <BaseInput {...register(name)} {...props} id={name} />
        {icon && <InputIcon icon={icon} />}
      </div>
    </FieldWrapper>
  );
};
