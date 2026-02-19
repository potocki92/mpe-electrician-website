/**
 * Central registry of all API endpoints with their request/response types
 */

import { ContactFormValues } from "@/components/organisms/contact-form/contactSchema";

import { TrackEventWithGeo } from "../analytics/core/types";

// Generic API response
export type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: string };

// ---------------- Contact API ----------------
export namespace ContactAPI {
  export type Request = ContactFormValues;
  export type Response = { lead: { id: string } };
  export const endpoint = "/api/contact";
}

// ---------------- Notification API ----------------
export namespace NotificationAPI {
  export type Request = { leadId: string; serviceNames: string[] };
  export type Response = null;
  export const endpoint = "/api/notifications/send";
}

// ---------------- Analytics API ----------------
export namespace AnalyticsAPI {
  export type Request = TrackEventWithGeo[];
  export type Response = null;
  export const endpoint = "/api/analytics";
}
