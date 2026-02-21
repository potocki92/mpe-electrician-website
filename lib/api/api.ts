// lib/api/api.ts
import { httpClient } from "./httpClient";
import { ContactAPI, NotificationAPI, AnalyticsAPI, ApiResponse } from "./types";

/** ---------------- Contact ---------------- */
export const submitContact = (
  data: ContactAPI.Request,
  sessionId?: string,
): Promise<ApiResponse<ContactAPI.Response>> =>
  httpClient<ContactAPI.Response>(ContactAPI.endpoint, {
    method: "POST",
    headers: sessionId ? { "x-session-id" : sessionId } : undefined,
    body: data as any,
  });

/** ---------------- Notification ---------------- */
export const sendNotification = (
  data: NotificationAPI.Request
): Promise<ApiResponse<NotificationAPI.Response>> =>
  httpClient<NotificationAPI.Response>(NotificationAPI.endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: data as any,
  });

/** ---------------- Analytics ---------------- */
export const sendAnalytics = (
  events: AnalyticsAPI.Request
): Promise<ApiResponse<AnalyticsAPI.Response>> =>
  httpClient<AnalyticsAPI.Response>(AnalyticsAPI.endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: events as any,
  });