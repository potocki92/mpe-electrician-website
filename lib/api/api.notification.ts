import { httpClient, ApiResponse } from "./httpClient";

export type NotificationPayload = {
  leadId: string;
  serviceNames: string[];
};

export const sendNotification = async (
  payload: NotificationPayload
): Promise<ApiResponse<null>> => {
  return httpClient<null>("/api/notifications/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
};