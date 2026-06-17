/** subcomponents/field/input.tsx - module in form layout architecture. */
"use client";
import { useFormContext } from "react-hook-form";

import { InputIcon } from "@/components/layout/form/ui/inputs";
import { BaseInput } from "@/components/layout/form/ui/inputs/base_input";
import { CommonFieldProps } from "@/types/types";

import { FieldWrapper } from "./wrapper";


export const InputField = ({
  name,
  label,
  hint,
  icon,
  ...props
}: CommonFieldProps) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const hasError = Boolean(errors[name]);
  const describedBy =
    [hint ? `${name}-hint` : null, hasError ? `${name}-error` : null]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <FieldWrapper name={name} label={label} hint={hint}>
      <div className="relative w-full">
        <BaseInput
          {...register(name)}
          {...props}
          id={name}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
        />
        {icon && <InputIcon icon={icon} />}
      </div>
    </FieldWrapper>
  );
};
