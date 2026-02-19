"use client";
import React from "react";
import { FieldValues, FormProvider, UseFormReturn } from "react-hook-form";

import { FormField } from "./field";
import { FormBody } from "./FormBody";
import { FormHeader } from "./FormHeader";

interface FormProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  onSubmit: (data: T) => void;
  children: React.ReactNode;
  className?: string;
}

const FormRoot = <T extends FieldValues>({
  form,
  children,
  className,
}: FormProps<T>) => {
  return (
    <FormProvider {...form}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
        }}
        className={className}
      >
        {children}
      </form>
    </FormProvider>
  );
};

type FormComponent = typeof FormRoot & {
  Header: typeof FormHeader;
  Body: typeof FormBody;
  Field: typeof FormField;
};

const Form = FormRoot as FormComponent;

Form.Header = FormHeader;
Form.Body = FormBody;
Form.Field = FormField;

export { Form };
