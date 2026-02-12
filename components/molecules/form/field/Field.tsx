"use client";

import { ComponentType } from "react";
import { FieldErrors, UseFormRegister } from "react-hook-form";

import { FormFieldConfig } from "@/types/form-fields";
import { ContactFormData, FieldComponents } from "@/types/types";

import { InputField } from "./Input";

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

  console.log(errors);

  return <Component {...field} register={register} errors={errors} />;
};
