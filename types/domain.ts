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

export interface LeadInsert {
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

export type CreateLeadInput = Omit<
  Lead,
  "id" | "status"
> & {
  status?: LeadStatus;
};