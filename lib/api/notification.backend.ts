import { reportError } from "@/lib/error/error.report";

/**
 * Payload webhooka powiadomienia o nowym leadzie.
 */
export type NotificationPayload = {
  leadId: string;
  serviceNames: string[];
};

const NOTIFICATION_WEBHOOK_URL = process.env.NOTIFICATION_WEBHOOK_URL;

/**
 * Wysyła powiadomienie backendowe do webhooka (tryb best effort).
 *
 * Zasady:
 * - jeśli `NOTIFICATION_WEBHOOK_URL` nie jest ustawiony, funkcja kończy się sukcesem,
 * - jeśli webhook zwróci błąd HTTP, zwracany jest opis błędu,
 * - wyjątki runtime są raportowane do systemu błędów.
 *
 * @param payload Dane leada i listy usług do przesłania.
 * @returns Wynik operacji jako sukces lub błąd.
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
