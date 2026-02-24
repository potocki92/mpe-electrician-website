/** subcomponents/field/field.tsx - module in form layout architecture. */
"use client";

import { ComponentType } from "react";
import { FieldErrors, UseFormRegister } from "react-hook-form";

import type { ContactFormData } from "@/components/features/contact/contact_form/types";
import { FormFieldConfig } from "@/types/form-fields";
import { FieldComponents } from "@/types/types";

import { InputField } from "./input";

export const FormField = ({
  field,
  register,
  errors,
}: {
  field: FormFieldConfig;
  register: UseFormRegister<ContactFormData>;
  errors?: FieldErrors<ContactFormData>;
}) => {
  const Component = (FieldComponents[field.type] ||
    InputField) as ComponentType<any>;
  return <Component {...field} register={register} errors={errors} />;
};
