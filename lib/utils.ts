import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
interface Lead {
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
export function activeLeadsCount(leads: Lead[]) {
  return leads.filter((lead) => lead.status !== "archived").length;
}

export function formatDate(dateString: string) {
  const date = new Date(dateString);
  return date.toLocaleString("pl-PL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
