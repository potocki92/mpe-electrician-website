import { ContactStep } from "@/constants/contact";
import { Lead } from "@/types/types";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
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

export const trackContactStep = (step: ContactStep) => {
  if (typeof window === "undefined") return;

  window.dataLayer?.push({
    event: "contact_step_view",
    step,
  });
};

export const trackContactSubmit = () => {
  if (typeof window === "undefined") return;

  window.dataLayer?.push({
    event: "contact_submit_success",
  });
};
