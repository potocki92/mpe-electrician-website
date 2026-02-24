/** subcomponents/field/calendar.tsx - module in form layout architecture. */
"use client";
import { CalendarIcon } from "lucide-react";
import { Controller, useFormContext } from "react-hook-form";

import { BaseInput } from "@/components/layout/form/ui/inputs/base_input";
import { InputIcon } from "@/components/layout/form/ui/inputs/input_icon";
import { CommonFieldProps } from "@/types/types";

import { FieldWrapper } from "./wrapper";

export const CalendarField = ({
  name,
  label,
  hint,
  ...props
}: CommonFieldProps) => {
  const { control } = useFormContext();

  return (
    <FieldWrapper name={name} label={label} hint={hint}>
      <div className="relative w-full">
        <Controller
          name={name}
          control={control}
          render={({ field: { onChange, value, ref } }) => (
            <>
              <BaseInput
                {...props}
                ref={ref}
                inputType="date"
                value={value || ""}
                onChange={onChange}
                id={name}
              />
              {!value && <InputIcon icon={CalendarIcon} />}
            </>
          )}
        />
      </div>
    </FieldWrapper>
  );
};
