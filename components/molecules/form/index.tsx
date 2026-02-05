"use client";
import React from "react";
import { FieldValues, FormProvider, UseFormReturn } from "react-hook-form";
import { FormField } from "./FormField";
import { FormTextarea } from "@/components/atoms/form/Textarea";
import { Checkbox } from "@/components/atoms/form/Checkbox";
import { ErrorMessage } from "@/components/atoms/form/ErrorMessage";
import { Fieldset } from "@/components/atoms/form/Fieldset";
import { FileUploadDropzone } from "@/components/atoms/form/FileUploadDropzone";
import { FileUploadLabel } from "@/components/atoms/form/FileUploadLabel";
import { FormInput } from "@/components/atoms/form/Input";
import { InputLabel } from "@/components/atoms/form/InputLabel";
import { Label } from "@/components/atoms/form/Label";
import { FormTextareaField } from "@/components/molecules/form/FormTextareaField";
import { FormFileField } from "@/components/molecules/form/FormFileField";
import { FormCheckboxField } from "@/components/molecules/form/FormCheckboxField.tsx";
import { SubmitButton } from "@/components/atoms/form/SubmitButton";
import { FieldWrapper } from "@/components/atoms/form/FieldWrapper";
import { FieldGrid } from "./FieldGrid";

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
  Checkbox: typeof Checkbox;
  CheckboxField: typeof FormCheckboxField;
  ErrorMessage: typeof ErrorMessage;
  Fieldset: typeof Fieldset;
  FileUploadDropzone: typeof FileUploadDropzone;
  FileUploadLabel: typeof FileUploadLabel;
  FileField: typeof FormFileField;
  Input: typeof FormInput;
  InputLabel: typeof InputLabel;
  Label: typeof Label;
  Textarea: typeof FormTextarea;
  TextareaField: typeof FormTextareaField;
  Field: typeof FormField;
  Submit: typeof SubmitButton;
  FieldWrapper: typeof FieldWrapper;
  Grid: typeof FieldGrid;
};

// 4. Przypisujemy komponenty statyczne do bazy
const Form = FormRoot as FormComponent;

Form.Checkbox = Checkbox;
Form.CheckboxField = FormCheckboxField;
Form.ErrorMessage = ErrorMessage;
Form.Fieldset = Fieldset;
Form.FileUploadDropzone = FileUploadDropzone;
Form.FileUploadLabel = FileUploadLabel;
Form.FileField = FormFileField;
Form.Input = FormInput;
Form.InputLabel = InputLabel;
Form.Label = Label;
Form.Textarea = FormTextarea;
Form.TextareaField = FormTextareaField;
Form.Field = FormField;
Form.Submit = SubmitButton;
Form.FieldWrapper = FieldWrapper;
Form.Grid = FieldGrid;

// 5. Eksportujemy ostateczny produkt
export { Form };
