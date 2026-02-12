import { LucideIcon } from "lucide-react";
import { ReactNode, ComponentType, MouseEventHandler } from "react";
import { FieldErrors, UseFormRegister, FieldValues } from "react-hook-form";
import z, { ZodTypeAny } from "zod";

import { CalendarField } from "@/components/molecules/form/field/Calendar";
import { CheckboxField } from "@/components/molecules/form/field/Checkbox";
import { ChipsField } from "@/components/molecules/form/field/Chips";
import { FileField } from "@/components/molecules/form/field/File";
import { GeoField } from "@/components/molecules/form/field/Geo";
import { InputField } from "@/components/molecules/form/field/Input";
import { RadioField } from "@/components/molecules/form/field/Radio";
import { SelectField } from "@/components/molecules/form/field/Select";
import { AreaField } from "@/components/molecules/form/field/TextArea";
import { ContactFormSchema } from "@/components/organisms/contact-form/contactSchema";
import { ServiceSelect } from "@/components/organisms/ServiceSelect";

export type LeadStatus =
  | "new"
  | "pending"
  | "contacted"
  | "archived"
  | "rejected";

export type SubmitStatus = "idle" | "success" | "error";
export type NavigationVariants = "desktop" | "mobile";
export type AdminTabId = "leads" | "services";
export type GridSpan = "full" | "half";

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  service_type: string[];
  preferred_date: string | null;
  message: string | null;
  file_url: string | null;
  status: LeadStatus;
  created_at: string;
}

export interface LeadEmailPayload {
  id: string;
  email: string;
  file_url: string | null;
}
export interface LeadItemProps {
  lead: Lead;
  isArchivedView: boolean;
  onStatusChange: (id: string, status: LeadStatus) => void;
}

export interface FieldOption {
  label: string;
  value: string;
  icon?: string;
  description?: string;
}

export const FieldComponents: FieldComponentMap = {
  input: InputField,
  textarea: AreaField,
  calendar: CalendarField,
  checkbox: CheckboxField,
  file: FileField,
  radio: RadioField,
  select: SelectField,
  chips: ChipsField,
  geo: GeoField,
  "service-select": ServiceSelect,
};

export type CommonFieldProps = {
  id: string;
  name: string;
  label?: ReactNode;
  hint?: ReactNode;
  placeholder?: string;
  options?: readonly FieldOption[];
  className?: string;
};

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
  | "geo";

export type FieldType = ControlledFieldType | UncontrolledFieldType;

export type ContactFormData = z.infer<typeof ContactFormSchema>;
// export interface FormFieldConfig extends CommonFieldProps {
//   readonly id: string;
//   readonly type: FieldType;
//   readonly name: keyof ContactFormData;
// }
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
export interface StepConfig {
  step: number;
  fields: (keyof ContactFormData)[];
  component: (props: {
    register: UseFormRegister<ContactFormData>;
    errors?: FieldErrors<ContactFormData>;
  }) => ReactNode;

  ui: {
    title: string;
    subtitle: string;
    nextLabel?: string;
    submitLabel?: string;
  };
}

export interface BaseFormProps<T extends FieldValues = ContactFormData> {
  register: UseFormRegister<T>;
  errors?: FieldErrors<T>;
}

export type ContactRegisterFormProps = BaseFormProps<ContactFormData>;
export type FieldComponenProps<T> = T & {
  register: UseFormRegister<ContactFormData>;
  errors?: FieldErrors<ContactFormData>;
};
export type FieldComponentMap = {
  [K in FormFieldConfig["type"]]: ComponentType<
    FieldComponenProps<Extract<FormFieldConfig, { type: K }>>
  >;
};
export interface TabConfig<T extends string = string> {
  id: T;
  label: string;
  icon: LucideIcon;
  count?: ReactNode;
}

export interface AdminTabsProps<T extends string = string> {
  tabs: readonly TabConfig<T>[];
  activeTab: T;
  setActiveTab: (id: T) => void;
}

export const UNITS_ARRAY = [
  "szt.",
  "mb.",
  "kpl.",
  "usługa",
  "roboczogodzina",
] as const;

export type ServiceUnit = (typeof UNITS_ARRAY)[number];

export enum ServiceType {
  SINGLE = "single",
  PACKAGE = "package",
  COMPLEX = "complex",
}

export interface Service {
  id: string;
  title: string;
  description: string;
  price_from: number;
  price_to: number | null;
  unit: ServiceUnit;
  is_active: boolean;
  sort_order: number;
  type: ServiceType;
  is_featured: boolean;
  icon?: string;
  features?: string[];
  excludes?: string[]; // ❗ KLUCZ
  replaces?: string[]; // opcjonalne
}

export interface NavbarLinkProps {
  href: string;
  label: string;
  variant?: NavigationVariants;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

export interface ContactServiceSelectProps {
  services: readonly Service[];
  selectedServices: readonly string[];
  toggleService: (title: string) => void;
  errors: FieldErrors<ContactFormData>;
}

export interface ColumnDef<T> {
  header: ReactNode;
  accessorKey?: keyof T;
  render?: (item: T, isExpanded?: boolean) => ReactNode;
  className?: string;
  cellClassName?: string;
}

export type SectionHeaderContent = {
  badge: string;
  title: string;
  highlightedWord: string;
  description: string;
};

export interface StepContextType {
  step: number;
  totalSteps: number;
  nextStep: () => void;
  prevStep: () => void;
}

export interface FileUploadProps {
  value?: File;
  onChange: (file: File | null) => void;
}
export interface FieldConfig<T> {
  id: keyof T;
  label: string;
  register: keyof T;
  placeholder?: string;
  type: FieldType;
}

export interface BaseField<
  TType extends FieldType,
  TValue,
> extends CommonFieldProps {
  readonly id: string;
  readonly type: TType;
  readonly name: keyof ContactFormData;
  readonly defaultValue?: TValue;
  readonly required?: boolean;
  readonly dependsOn?: readonly FieldCondition[];
}
export interface InputFieldConfig extends BaseField<
  "input" | "textarea",
  string
> {
  autoComplete?: string;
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
export interface GeoFieldConfig extends BaseField<"geo", string> {}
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
  | GeoFieldConfig
  | ServiceSelectFieldConfig;

export type ConditionOperator = "equals" | "notEquals" | "includes" | "exists";
export interface FieldCondition {
  field: keyof ContactFormData;
  operator: ConditionOperator;
  value?: unknown;
}
export const fieldToZod = (field: FormFieldConfig): ZodTypeAny => {
  let schema: ZodTypeAny;

  switch (field.type) {
    case "input":
    case "textarea":
    case "geo":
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
  } else {
    schema = schema.optional();
  }

  return schema;
};

export const buildZodSchema = (fields: readonly FormFieldConfig[]) => {
  const shape: Record<string, ZodTypeAny> = {};

  fields.forEach((field) => {
    shape[field.name as string] = fieldToZod(field);
  });

  return z.object(shape);
};

export enum Steps {
  SERVICES = 1,
  DETAILS = 2,
  CONTACT = 3,
}
