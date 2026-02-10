"use client";
import { CalendarIcon } from "lucide-react";
import { Controller, useFormContext } from "react-hook-form";

import { BaseInput } from "@/components/atoms/form/inputs/BaseInput";
import { InputIcon } from "@/components/atoms/form/inputs/InputIcon";
import { CommonFieldProps } from "@/types/types";

import { FieldWrapper } from "./Wrapper";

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
                type="date"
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
