import { LucideIcon } from "lucide-react";
import z from "zod";

import { CommonFieldProps, ContactFormData, FieldOption } from "./types";
export type HTMLInputType =
  | "text"
  | "email"
  | "tel"
  | "number"
  | "password"
  | "url"
  | "search"
  | "hidden"
  | "date";

export const CONTROLLED_FIELDS = [
  "chips",
  "file",
  "calendar",
  "service-select",
] as const;

export type ControlledFieldType = (typeof CONTROLLED_FIELDS)[number];

export type UncontrolledFieldType =
  | "input"
  | "checkbox"
  | "radio"
  | "textarea"
  | "select"

export type FieldType = ControlledFieldType | UncontrolledFieldType;
export type ConditionOperator = "equals" | "notEquals" | "includes" | "exists";
export interface FieldCondition {
  field: keyof ContactFormData;
  operator: ConditionOperator;
  value?: unknown;
}
export interface BaseField<
  TType extends FieldType,
  TValue,
> extends CommonFieldProps {
  readonly id: string;
  readonly type: TType;
  readonly name: Extract<keyof ContactFormData, string>;
  readonly defaultValue?: TValue;
  readonly required?: boolean;
  readonly dependsOn?: readonly FieldCondition[];
  readonly schema?: z.ZodTypeAny;
}
export interface InputFieldConfig<
  TInputType extends HTMLInputType = HTMLInputType,
> extends BaseField<"input" | "textarea", string> {
  inputType?: TInputType;
  autoComplete?: string;
  inputMode?: "text" | "tel" | "email" | "numeric" | "decimal" | "search" | "url" | "none";
  maxLength?: number;
  icon?: LucideIcon;
}
export interface CheckboxFieldConfig extends BaseField<"checkbox", boolean> {}
export interface SelectFieldConfig extends BaseField<
  "select" | "radio",
  string
> {
  options: readonly FieldOption[];
}
export interface ChipsFieldConfig extends BaseField<"chips", string[]> {
  options: readonly FieldOption[];
}
export interface FileFieldConfig extends BaseField<"file", File | null> {
  accept?: string;
}
export interface CalendarFieldConfig extends BaseField<"calendar", string> {
  minDate?: string;
  maxDate?: string;
}
export interface ServiceSelectFieldConfig extends BaseField<
  "service-select",
  string[]
> {}
export type FormFieldConfig =
  | InputFieldConfig
  | CheckboxFieldConfig
  | SelectFieldConfig
  | ChipsFieldConfig
  | FileFieldConfig
  | CalendarFieldConfig
  | ServiceSelectFieldConfig;
