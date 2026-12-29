export type LeadStatus =
  | "new"
  | "pending"
  | "contacted"
  | "completed"
  | "archived"
  | "rejected";

export type ClientTypeEnum = "private" | "business";
export type PackageEnum = "apartment" | "developer" | "commercial";
export type LeadTimeline = "asap" | "this_month" | "flexible" | "quote_only";
export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  service_type: string[];
  service_names?: string[];
  location?: string | null;
  client_type?: ClientTypeEnum;
  timeline?: LeadTimeline | null;
  preferred_date: string | null;
  message: string | null;
  file_url: string | null;
  status: LeadStatus;
  created_at: string;
  deleted_at?: string | null;
}

export interface LeadInsert {
  id?: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  client_type: ClientTypeEnum;
  package?: PackageEnum | null;
  timeline?: LeadTimeline | null;
  service_type: string[];
  preferred_date: string | null;
  message: string | null;
  file_url: string | null;
  session_id: string;
  status: LeadStatus;
  created_at: string;
}

export type CreateLeadInput = Omit<Lead, "id" | "status"> & {
  status?: LeadStatus;
};
