export type NotificationPayload = {
  leadId: string;
  serviceNames: string[];
};

export const sendNotification = async (payload: NotificationPayload) => {
  try {
    // Tutaj logika wysyłki powiadomienia np. z leadsServiceAdmin
    await leadsServiceAdmin.sendNotification(payload.leadId, payload.serviceNames);
    return { success: true };
  } catch (err) {
    console.error("[Notification API] sendNotification failed", err);
    return { success: false, error: (err as Error).message };
  }
};