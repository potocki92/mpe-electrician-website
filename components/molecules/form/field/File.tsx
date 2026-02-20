"use client";
import { useFormContext, Controller } from "react-hook-form";

import { CommonFieldProps } from "@/types/types";

import { FileUpload } from "./FileUpload";
import { FieldWrapper } from "./Wrapper";

export const FileField = ({ name, label, hint }: CommonFieldProps) => {
  const { control } = useFormContext();;
  
  return (
    <FieldWrapper name={name} label={label} hint={hint}>
      <Controller
        name={name}
        control={control}
        render={({ field: { value, onChange } }) => (
          <FileUpload value={value} onChange={onChange} />
        )}
      />
    </FieldWrapper>
  );
};
