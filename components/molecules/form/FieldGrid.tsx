"use client";
import { Form } from "./index";
import { FieldConfig } from "@/types/types";
import {
  UseFormRegister,
  FieldErrors,
  FieldValues,
  Path,
} from "react-hook-form";

interface FieldGridProps<T extends FieldValues> {
  fields: readonly FieldConfig<T>[];
  register: UseFormRegister<T>;
  errors: FieldErrors<T>;
}

export const FieldGrid = <T extends FieldValues>({
  fields,
  register,
  errors,
}: FieldGridProps<T>) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
      {fields.map((field) => (
        <Form.Field
          key={String(field.id)}
          label={field.label}
          placeholder={field.placeholder}
          type={field.type}
          registration={register(field.id as Path<T>)}
          error={errors[field.id] as any}
          className={field.gridSpan === "full" ? "sm:col-span-2" : "col-span-1"}
        />
      ))}
    </div>
  );
};
