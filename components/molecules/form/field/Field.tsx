"use client";

import { FieldComponents, FormFieldProps } from "@/types/types";

import { InputField } from "./Input";

export const FormField = (props: FormFieldProps) => {
  const Component = FieldComponents[props.type] || InputField;
  return <Component {...props} />;
};
