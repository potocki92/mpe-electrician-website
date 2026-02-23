import { reportError } from "@/lib/error/error.report";

export type NotificationPayload = {
  leadId: string;
  serviceNames: string[];
};

const NOTIFICATION_WEBHOOK_URL = process.env.NOTIFICATION_WEBHOOK_URL;

/**
 * Backendowy helper do wysyłki powiadomień.
 *
 * Działa jako "best effort":
 * - jeśli webhook nie jest skonfigurowany, nie blokuje flow zapisu leada,
 * - jeśli webhook jest ustawiony, próbuje wysłać payload jako JSON.
 */
export const sendNotificationBackend = async (
  payload: NotificationPayload,
): Promise<{ success: true } | { success: false; error: string }> => {
  if (!NOTIFICATION_WEBHOOK_URL) {
    return { success: true };
  }

  try {
    const response = await fetch(NOTIFICATION_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return {
        success: false,
        error: `Notification webhook failed: ${response.status} ${response.statusText}`,
      };
    }

    return { success: true };
  } catch (err: unknown) {
    reportError(err, "[Notification][Backend] sendNotification failed", {
      leadId: payload.leadId,
      serviceNames: payload.serviceNames,
    });

    return {
      success: false,
      error: err instanceof Error ? err.message : "Unknown error",
    };
  }
};
