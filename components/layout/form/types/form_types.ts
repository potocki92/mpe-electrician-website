/** types/form_types.ts - module in form layout architecture. */
import { LucideIcon } from "lucide-react";
import { ComponentType, ReactNode } from "react";
import { FieldErrors, FieldValues, UseFormRegister } from "react-hook-form";
import z, { ZodTypeAny } from "zod";

import { ContactFormValues } from "@/components/organisms/contact-form/contactSchema";
import { ServiceSelect } from "@/components/organisms/ServiceSelect";
import { FormFieldConfig } from "@/types/form-fields";

import { CalendarField } from "../subcomponents/field/calendar";
import { CheckboxField } from "../subcomponents/field/checkbox";
import { ChipsField } from "../subcomponents/field/chips";
import { FileField } from "../subcomponents/field/file";
import { InputField } from "../subcomponents/field/input";
import { RadioField } from "../subcomponents/field/radio";
import { SelectField } from "../subcomponents/field/select";
import { AreaField } from "../subcomponents/field/text_area";

/** Shared option object used by select-like form fields. */
export interface FieldOption {
  label: string;
  value: string;
  icon?: string;
  description?: string;
}

/** Base UI contract consumed by all field renderer components. */
export type CommonFieldProps = {
  id: string;
  name: string;
  label?: ReactNode;
  hint?: ReactNode;
  placeholder?: string;
  options?: readonly FieldOption[];
  className?: string;
  icon?: LucideIcon;
};

/** Canonical data shape returned from the contact form submission flow. */
export type ContactFormData = ContactFormValues;

/** Raw static step definition used to build multi-step form runtime config. */
export interface RawStepConfig {
  id: number;
  title: string;
  description: string;
  legend: string;
  fields: readonly FormFieldConfig[];
  ui: {
    submitLabel?: string;
    nextLabel?: string;
  };
}

/** Core register + errors bundle used by reusable field components. */
export interface BaseFormProps<T extends FieldValues = ContactFormData> {
  register: UseFormRegister<T>;
  errors?: FieldErrors<T>;
}

/** Full props passed to field components after type-discriminated extraction. */
export type FieldComponenProps<T> = T & {
  register: UseFormRegister<ContactFormData>;
  errors?: FieldErrors<ContactFormData>;
};

/** Mapping between field type and field renderer component. */
export type FieldComponentMap = {
  [K in FormFieldConfig["type"]]: ComponentType<
    FieldComponenProps<Extract<FormFieldConfig, { type: K }>>
  >;
};

/** Runtime registry resolving declarative field types to React components. */
export const FieldComponents: FieldComponentMap = {
  input: InputField,
  textarea: AreaField,
  calendar: CalendarField,
  checkbox: CheckboxField,
  file: FileField,
  radio: RadioField,
  select: SelectField,
  chips: ChipsField,
  "service-select": ServiceSelect,
};

/** Resolves a field config to a zod schema node with required validation. */
export const fieldToZod = (field: FormFieldConfig): ZodTypeAny => {
  if (field.schema) {
    return field.schema;
  }
  let schema: ZodTypeAny;
  switch (field.type) {
    case "input":
    case "textarea":
      schema = z.string();
      break;
    case "checkbox":
      schema = z.boolean();
      break;
    case "select":
    case "radio":
      schema = z.string();
      break;
    case "chips":
    case "service-select":
      schema = z.array(z.string());
      break;
    case "calendar":
      schema = z.string();
      break;
    case "file":
      schema = z.instanceof(File).nullable();
      break;
    default:
      schema = z.any();
  }
  if (field.required) {
    schema = schema.refine((v) => v !== undefined && v !== null && v !== "", {
      message: "Pole wymagane",
    });
  }
  return schema;
};

/** Builds a full object schema from an ordered list of field definitions. */
export const buildZodSchema = (fields: readonly FormFieldConfig[]) => {
  const shape: Record<string, ZodTypeAny> = {};
  fields.forEach((field) => {
    shape[field.name as string] = fieldToZod(field);
  });
  return z.object(shape);
};
