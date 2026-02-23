import {
  sendNotificationBackend,
  NotificationPayload,
} from "@/lib/api/notification.backend";
import { createAppError } from "@/lib/error/error.utils";

/**
 * Wysyła powiadomienie przez backendowy adapter API.
 *
 * @param data - Payload powiadomienia wymagany przez backend.
 * @param sessionId - Identyfikator sesji przekazywany do metadanych błędów.
 * @returns Potwierdzenie poprawnego wysłania powiadomienia.
 * @throws AppError Gdy backend zwróci niepowodzenie lub wystąpi błąd runtime.
 */
export async function sendNotificationUseCase(
  data: NotificationPayload,
  sessionId: string,
) {
  try {
    const res = await sendNotificationBackend(data);
    if (!res.success) {
      throw createAppError({
        registryKey: "NETWORK",
        userMessage: "Nie udało się wysłać powiadomienia",
        meta: { payload: data, sessionId },
      });
    }
    return { notified: true };
  } catch (err: any) {
    throw createAppError({
      registryKey: "NETWORK",
      message: err?.message,
      meta: { payload: data, sessionId },
    });
  }
}
