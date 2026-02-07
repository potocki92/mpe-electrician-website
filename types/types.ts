import { ContactFormSchema } from "@/components/organisms/contact-form/contactSchema";
import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";
import { FieldErrors, UseFormRegister, FieldValues } from "react-hook-form";
import z from "zod";

export type LeadStatus =
  | "new"
  | "pending"
  | "contacted"
  | "archived"
  | "rejected";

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

export interface LeadItemProps {
  lead: Lead;
  isArchivedView: boolean;
  onStatusChange: (id: string, status: LeadStatus) => void;
}
export type FieldType =
  | "checkbox"
  | "file"
  | "chips"
  | "radio"
  | "input"
  | "select"
  | "textarea"
  | "custom-service-select";

export type ContactFormData = z.infer<typeof ContactFormSchema>;
export interface FormFieldConfig {
  readonly id: string;
  readonly name: keyof ContactFormData;
  readonly type: FieldType;
  readonly label?: string | ReactNode;
  readonly placeholder?: string;
  readonly hint?: string | ReactNode;
  readonly options?: readonly { label: string; value: string; icon?: string }[];
  readonly className?: string;
}
export interface RawStepConfig {
  readonly id: number;
  readonly title: string;
  readonly description: string;
  readonly legend: string;
  readonly fields: readonly FormFieldConfig[];
  readonly ui: {
    readonly submitLabel?: string;
    readonly nextLabel?: string;
  };
}
export interface StepConfig {
  step: number; 
  fields: (keyof ContactFormData)[];
  component: () => React.ReactNode;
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

export type AdminTabId = "leads" | "services";

export interface TabConfig<T extends string = string> {
  id: T;
  label: string;
  icon: LucideIcon;
  count?: ReactNode;
}

export interface AdminTabsProps<T extends string = string> {
  tabs: TabConfig<T>[];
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

export type SubmitStatus = "idle" | "success" | "error";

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

export type NavigationVariants = "desktop" | "mobile";
export interface NavbarLinkProps {
  href: string;
  label: string;
  variant?: NavigationVariants;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export interface ContactServiceSelectProps {
  services: Service[];
  selectedServices: string[];
  toggleService: (title: string) => void;
  errors: FieldErrors<ContactFormData>;
}

export type ColumnDef<T> = {
  header: ReactNode;
  accessorKey?: keyof T;
  render?: (item: T, isExpanded?: boolean) => React.ReactNode;
  className?: string;
  cellClassName?: string;
};

export type SectionHeaderContent = {
  badge: string;
  title: string;
  highlightedWord: string;
  description: string;
};

export type FileUploadProps = {
  value?: File;
  onChange: (file: File | null) => void;
};

export interface StepContextType {
  step: number;
  totalSteps: number;
  nextStep: () => void;
  prevStep: () => void;
}

export type GridSpan = "full" | "half";
export interface FieldConfig<T> {
  id: keyof T;
  label: string;
  register: string;
  placeholder?: string;
  type: string;
}
