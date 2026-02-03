import { ContactFormSchema } from "@/components/contact/form-parts/contactSchema";
import { ContactStep } from "@/constants/contact";
import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";
import { FieldErrors, UseFormRegister } from "react-hook-form";
import z from "zod";

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  service_type: string[];
  preferred_date: string | null;
  message: string | null;
  file_url: string | null;
  status: string;
  created_at: string;
}
export interface LeadItemProps {
  lead: Lead;
  isArchivedView: boolean;
  onStatusChange: (id: string, status: string) => void;
}
export const UNITS_ARRAY = [
  "szt.",
  "mb.",
  "kpl.",
  "usługa",
  "roboczogodzina",
] as const;

export type SERVICE_UNITS = (typeof UNITS_ARRAY)[number];
export enum SERVICE_TYPE {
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
  unit: SERVICE_UNITS;
  is_active: boolean;
  sort_order: number;
  type: SERVICE_TYPE;
  is_featured: boolean;
}

export interface TabConfig {
  id: string;
  label: string;
  icon: LucideIcon;
  count?: ReactNode; // Zmieniamy na ReactNode, aby wspierać badge i animacje
}
export interface AdminTabsProps {
  tabs: TabConfig[];
  activeTab: string;
  setActiveTab: (id: any) => void;
}
export interface ThankYouModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface FileUploadProps {
  value?: File;
  onChange: (file: File | null) => void;
}
export interface ContactServiceSelectProps {
  services: Service[];
  selectedServices: string[];
  toggleService: (title: string) => void;
  errors: FieldErrors<ContactFormData>;
}
export interface ContactRegisteFormProps {
  register: UseFormRegister<ContactFormData>;
  errors?: FieldErrors<ContactFormData>;
}
export type ContactFormData = z.infer<typeof ContactFormSchema>;
export type SubmitStatusType = "idle" | "success" | "error";
export interface SectionHeaderContent {
  badge?: string;
  title: string;
  highlightedWord?: string;
  description: string;
}
export type ColumnDef<T> = {
  header: ReactNode;
  accessorKey?: keyof T;
  render?: (item: T, isExpanded?: boolean) => React.ReactNode;
  className?: string;
  cellClassName?: string;
};

export interface NavbarLinkProps {
  href: string;
  label: string;
  variant?: "desktop" | "mobile";
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export type ContactStepConfig = {
  step: ContactStep;
  legend: string;
  fields: (keyof ContactFormData)[];
};