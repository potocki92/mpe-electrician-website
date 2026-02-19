export type LeadStatus =
  | "new"
  | "pending"
  | "contacted"
  | "archived"
  | "rejected";

export type ClientTypeEnum = "private" | "business";
export type PackageEnum = "apartment" | "developer" | "commercial";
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

export interface LeadInsert {
  name: string;
  email: string;
  phone: string;
  location: string;
  client_type: ClientTypeEnum;
  package_id?: PackageEnum | null;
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
