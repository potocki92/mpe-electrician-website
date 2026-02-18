// lib/api/api.ts
import { httpClient } from "./httpClient";
import { ContactAPI, NotificationAPI, AnalyticsAPI, ApiResponse } from "./types";

/** ---------------- Contact ---------------- */
export const submitContact = (
  data: ContactAPI.Request
): Promise<ApiResponse<ContactAPI.Response>> =>
  httpClient<ContactAPI.Response>(ContactAPI.endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

/** ---------------- Notification ---------------- */
export const sendNotification = (
  data: NotificationAPI.Request
): Promise<ApiResponse<NotificationAPI.Response>> =>
  httpClient<NotificationAPI.Response>(NotificationAPI.endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

/** ---------------- Analytics ---------------- */
export const sendAnalytics = (
  events: AnalyticsAPI.Request
): Promise<ApiResponse<AnalyticsAPI.Response>> =>
  httpClient<AnalyticsAPI.Response>(AnalyticsAPI.endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(events),
  });