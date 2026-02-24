import { LucideIcon } from "lucide-react";
import { ReactNode, MouseEventHandler } from "react";
import { FieldErrors } from "react-hook-form";

import type { ContactFormData } from "@/components/features/contact/contact_form/types";
import {
  BaseFormProps,
  FieldComponenProps,
  FieldComponentMap,
  FieldComponents,
  FieldOption,
  RawStepConfig,
  buildZodSchema,
  fieldToZod,
  CommonFieldProps,
} from "@/components/layout/form/types/form_types";

import { Lead, LeadStatus } from "./domain";
import { FieldType } from "./form-fields";

export type {
  BaseFormProps,
  CommonFieldProps,
  ContactFormData,
  FieldComponenProps,
  FieldComponentMap,
  FieldOption,
  RawStepConfig,
};

export { FieldComponents, buildZodSchema, fieldToZod };

export type SubmitStatus = "idle" | "success" | "error" | "warning";
export type NavigationVariants = "desktop" | "mobile";
export type AdminTabId = "leads" | "services";
export type GridSpan = "full" | "half";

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
  isActive?: boolean;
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

export enum Steps {
  SERVICES = 1,
  DETAILS = 2,
  CONTACT = 3,
}
