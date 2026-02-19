import { sendNotificationBackend, NotificationPayload } from "@/lib/api/notification.backend";
import { createAppError } from "@/lib/error/error.utils";

export async function sendNotificationUseCase(data: NotificationPayload, sessionId: string) {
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