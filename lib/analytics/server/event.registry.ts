// lib/analytics/server/event.registry.ts
import { TrackEventPayload } from "../core/types";

export type ServerEventKey = 
  | "ORDER_COMPLETED"
  | "CONTACT_FORM_SENT"
  | "ADMIN_LOGIN_SUCCESS";

// Definiujemy fabryki dla każdego klucza
export const SERVER_EVENT_REGISTRY: Record<ServerEventKey, () => Omit<TrackEventPayload, "device">> = {
  ORDER_COMPLETED: () => ({
    event: "order_completed",
    page: "server_action",
    // inne domyślne dane dla serwera
  }),
  CONTACT_FORM_SENT: () => ({
    event: "contact_form_success",
    page: "contact_api",
  }),
  ADMIN_LOGIN_SUCCESS: () => ({
    event: "admin_auth",
    page: "login_page",
  }),
};
