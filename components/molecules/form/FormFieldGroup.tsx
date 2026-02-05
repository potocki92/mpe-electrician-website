"use client";
import { FieldConfig } from "@/types/types";
import { Form } from "../../molecules/form";
import {
  UseFormRegister,
  FieldErrors,
  FieldValues,
  Path,
} from "react-hook-form";

interface FormFieldGroupProps<T extends FieldValues> {
  fields: readonly FieldConfig<T>[];
  register: UseFormRegister<T>;
  errors: FieldErrors<T>;
  columns?: 1 | 2;
}

export const FormFieldGroup = <T extends FieldValues>({
  fields,
  register,
  errors,
  columns = 1,
}: FormFieldGroupProps<T>) => {
  return (
    <div
      className={`grid gap-6 ${columns === 2 ? "sm:grid-cols-2" : "grid-cols-1"}`}
    >
      {fields.map((field) => {
        const { id, gridSpan, ...fieldProps } = field;

        return (
          <Form.Field
            key={String(id)}
            {...fieldProps}
            registration={register(id as Path<T>)}
            error={errors[id] as any}
            className={gridSpan === "full" ? "sm:col-span-2" : "col-span-1"}
          />
        );
      })}
    </div>
  );
};
