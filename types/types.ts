import { LucideIcon } from "lucide-react";

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  service_type: string;
  preferred_date: string | null;
  message: string | null;
  photo_url: string | null;
  status: string;
  created_at: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  price_display: string;
  is_active: boolean;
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
