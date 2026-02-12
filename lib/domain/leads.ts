import { Lead } from "@/types/types";

/**
 * Counts active (non-archived) leads.
 */
export const activeLeadsCount = (leads: readonly Lead[]): number =>
  leads.filter((lead) => lead.status !== "archived").length;
