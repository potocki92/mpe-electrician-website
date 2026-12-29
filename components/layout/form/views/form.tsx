/** views/form.tsx - module in form layout architecture. */
"use client";
import React from "react";
import { FieldValues, FormProvider, UseFormReturn } from "react-hook-form";

import { FormField } from "../subcomponents/field";

import { FormBody } from "./form_body";
import { FormHeader } from "./form_header";

/** Shared props for generic form root component. */
interface FormProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  onSubmit: (data: T) => void;
  children: React.ReactNode;
  className?: string;
}

/** Generic form container integrating react-hook-form context. */
const FormRoot = <T extends FieldValues>({
  form,
  children,
  onSubmit,
  className,
}: FormProps<T>) => {
  return (
    <FormProvider {...form}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit(form.getValues());
        }}
        noValidate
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
