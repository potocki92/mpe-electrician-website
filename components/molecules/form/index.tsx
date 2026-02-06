"use client";
import React from "react";
import { FieldValues, FormProvider, UseFormReturn } from "react-hook-form";
import { FormField } from "./FormField";
import { FormTextareaField } from "@/components/molecules/form/FormTextareaField";
import { FormFileField } from "@/components/molecules/form/FormFileField";
import { FormCheckboxField } from "@/components/molecules/form/FormCheckboxField.tsx";
import { FieldGrid } from "./FieldGrid";
import { FormHeader } from "./FormHeader";
import { FormBody } from "./FormBody";

// 1. Definiujemy propsy z generykiem T
interface FormProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  onSubmit: (data: T) => void;
  children: React.ReactNode;
  className?: string;
}

// 2. Tworzymy czysty komponent funkcyjny, który zachowuje generyczność T
const FormRoot = <T extends FieldValues>({
  form,
  onSubmit,
  children,
  className,
}: FormProps<T>) => {
  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className={className}>
        {children}
      </form>
    </FormProvider>
  );
};

// 3. Definiujemy typ dla całego obiektu Form, używając typeof FormRoot
// Dzięki temu zachowujemy generyczność oryginalnej funkcji
type FormComponent = typeof FormRoot & {
  Header: typeof FormHeader;
  Body: typeof FormBody;
  Grid: typeof FieldGrid;
  CheckboxField: typeof FormCheckboxField;
  Field: typeof FormField;
  FileField: typeof FormFileField;
  TextareaField: typeof FormTextareaField;
};

// 4. Przypisujemy komponenty statyczne do bazy
const Form = FormRoot as FormComponent;

Form.Header = FormHeader;
Form.Body = FormBody;
Form.Grid = FieldGrid;
Form.CheckboxField = FormCheckboxField;
Form.Field = FormField;
Form.FileField = FormFileField;
Form.TextareaField = FormTextareaField;
// 5. Eksportujemy ostateczny produkt
export { Form };
