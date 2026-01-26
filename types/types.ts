import { LucideIcon } from "lucide-react";

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  service_type: string[];
  preferred_date: string | null;
  message: string | null;
  photo_url: string | null;
  status: string;
  created_at: string;
}
export const UNITS_ARRAY = [
  "szt.",
  "mb.",
  "kpl.",
  "usługa",
  "roboczogodzina",
] as const;

export type SERVICE_UNITS = (typeof UNITS_ARRAY)[number];
export interface Service {
  id: string;
  title: string;
  description: string;
  price_from: number;
  price_to: number | null;
  unit: SERVICE_UNITS;
  is_active: boolean;
  sort_order: number;
}

export interface TabConfig {
  id: string;
  label: string;
  icon: LucideIcon;
  count: number;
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
