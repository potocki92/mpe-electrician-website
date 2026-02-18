import { leadsServiceAdmin } from "@/lib/supabase/leads-service-admin";

export type NotificationPayload = {
  leadId: string;
  serviceNames: string[];
};

/**
 * Backendowy helper do wysyłki powiadomień
 * - nie używa fetch/httpClient
 * - działa bezpośrednio na Node + Supabase
 */
export const sendNotificationBackend = async (
  payload: NotificationPayload
): Promise<{ success: true } | { success: false; error: string }> => {
  try {
    // wywołanie istniejącej logiki w leadsServiceAdmin
    await leadsServiceAdmin.sendNotification(payload.leadId, payload.serviceNames);

    return { success: true };
  } catch (err: any) {
    console.error("[Notification][Backend] sendNotification failed", err);
    return { success: false, error: err?.message || "Unknown error" };
  }
};