/** subcomponents/field/text_area.tsx - module in form layout architecture. */
"use client";
import { useFormContext, useWatch } from "react-hook-form";

import { BaseArea } from "@/components/layout/form/ui/inputs/base_area";
import { CommonFieldProps } from "@/types/types";

import { FieldWrapper } from "./wrapper";

export const AreaField = ({
  name,
  label,
  hint,
  maxLength,
  ...props
}: CommonFieldProps & { maxLength?: number }) => {
  const { register, control } = useFormContext();
  const value = useWatch({ control, name }) as string | undefined;
  const count = value?.length ?? 0;

  return (
    <FieldWrapper name={name} label={label} hint={hint}>
      <BaseArea {...register(name)} {...props} id={name} maxLength={maxLength} />
      {maxLength ? (
        <div className="px-1 text-right text-[11px] text-white/50" aria-hidden="true">
          {count}/{maxLength}
        </div>
      ) : null}
    </FieldWrapper>
  );
};
